using System.Security.Cryptography;
using System.Text;
using MedislotBackend.Data;
using MedislotBackend.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace MedislotBackend.Services
{
    public class PasswordResetService : IPasswordResetService
    {
        private readonly AppDbContext _context;
        private readonly IEmailService _emailService;
        private readonly IConfiguration _configuration;
        private readonly IPasswordHasher<User> _passwordHasher;


        public PasswordResetService(AppDbContext context, IEmailService emailService, IConfiguration configuration, IPasswordHasher<User> passwordHasher)
        {
            _context = context;
            _emailService = emailService;
            _configuration = configuration;
            _passwordHasher = passwordHasher;
        }

        private static string HashToken(string token)
        {
            var bytes = SHA256.HashData(Encoding.UTF8.GetBytes(token));
            return Convert.ToHexString(bytes);
        }

        public async Task ForgotPasswordAsync(string email)
        {
            var normalized = email.Trim().ToLower();
            var user = await _context.Users.FirstOrDefaultAsync(u => u.Email.ToLower() == normalized);

            // Always return silently so callers can't discover which emails are registered
            if (user is null) return;

            // Invalidate any earlier unused tokens for this user
            var oldTokens = await _context.PasswordResetTokens
                .Where(t => t.UserId == user.Id && t.UsedAt == null)
                .ToListAsync();
            _context.PasswordResetTokens.RemoveRange(oldTokens);

            var rawToken = Convert.ToHexString(RandomNumberGenerator.GetBytes(32));

            _context.PasswordResetTokens.Add(new PasswordResetToken
            {
                UserId = user.Id,
                TokenHash = HashToken(rawToken),
                ExpiresAt = DateTime.UtcNow.AddMinutes(30)
            });

            await _context.SaveChangesAsync();

            var baseUrl = _configuration["Frontend:ResetPasswordUrl"] ?? "http://localhost:5173/reset-password";
            var link = $"{baseUrl}?token={rawToken}";

            var body = $"""
            Hello,

            Use this link to reset your MediSlot password. It expires in 30 minutes.

            {link}

            If you didn't request this, you can ignore this email.
            """;

            await _emailService.SendAsync(user.Email, "Reset your MediSlot password", body);
        }

        public async Task<bool> ResetPasswordAsync(string token, string newPassword)
        {
            var hash = HashToken(token);

            var resetToken = await _context.PasswordResetTokens
                .Include(t => t.User)
                .FirstOrDefaultAsync(t => t.TokenHash == hash
                                       && t.UsedAt == null
                                       && t.ExpiresAt > DateTime.UtcNow);

            if (resetToken is null) return false;

            resetToken.User.PasswordHash = _passwordHasher.HashPassword(resetToken.User, newPassword);

            resetToken.UsedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();

            return true;
        }
    }
}
