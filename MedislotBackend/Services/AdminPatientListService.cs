using MedislotBackend.Data;
using MedislotBackend.Models.Dtos;
using Microsoft.EntityFrameworkCore;

namespace MedislotBackend.Services
{
    public class AdminPatientListService : IAdminPatientListService
    {
        private readonly AppDbContext _context;

        public AdminPatientListService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<AdminPatientListDto>> GetAllAsync(string? search)
        {
            var query = _context.Patients
                .Include(p => p.User)
                .AsQueryable();

            if (!string.IsNullOrWhiteSpace(search))
            {
                var term = search.Trim().ToLower();
                query = query.Where(p =>
                    p.User.FullName.ToLower().Contains(term) ||
                    p.User.Email.ToLower().Contains(term));
            }

            return await query
                .OrderBy(p => p.User.FullName)
                .Select(p => new AdminPatientListDto
                {
                    Id = p.Id,
                    UserId = p.UserId,
                    FullName = p.User.FullName,
                    Email = p.User.Email,
                    Phone = p.User.Phone,
                    DateOfBirth = p.DateOfBirth,
                    IsActive = p.User.IsActive
                })
                .ToListAsync();
        }
    }
}
