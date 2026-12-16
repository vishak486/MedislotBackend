using MedislotBackend.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace MedislotBackend.Data
{
    public static class AdminSeeder
    {
        public static async Task SeedAsync(IServiceProvider services)
        {
            using var scope = services.CreateScope();

            var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            var hasher = scope.ServiceProvider.GetRequiredService<IPasswordHasher<User>>();
            var config = scope.ServiceProvider.GetRequiredService<IConfiguration>();

            var email = config["Admin:Email"];
            var password = config["Admin:Password"];

            // Skip if credentials are not configured
            if (string.IsNullOrEmpty(email) || string.IsNullOrEmpty(password))
                return;

            // Skip if an admin already exists
            if (await context.Users.AnyAsync(u => u.Role == "Admin"))
                return;

            var admin = new User
            {
                FullName = "System Admin",
                Email = email,
                Phone = "1293032345",
                Role = "Admin"
            };

            admin.PasswordHash = hasher.HashPassword(admin, password);

            context.Users.Add(admin);
            await context.SaveChangesAsync();
        }
    }
}