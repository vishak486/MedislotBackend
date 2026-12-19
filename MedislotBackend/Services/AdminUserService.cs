using MedislotBackend.Data;
using Microsoft.EntityFrameworkCore;

namespace MedislotBackend.Services
{
    public class AdminUserService : IAdminUserService
    {
        private readonly AppDbContext _context;

        public AdminUserService(AppDbContext context)
        {
            _context = context;
        }

        // returns null on success, or an error string
        public async Task<string?> SetStatusAsync(Guid userId, bool isActive, Guid currentAdminId)
        {
            if (userId == currentAdminId)
                return "CannotModifySelf";

            var user = await _context.Users.FirstOrDefaultAsync(u => u.Id == userId);
            if (user == null)
                return "NotFound";

            user.IsActive = isActive;
            await _context.SaveChangesAsync();

            return null;
        }

    }
}
