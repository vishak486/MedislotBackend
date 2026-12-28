using MedislotBackend.Data;
using MedislotBackend.Models.Dtos;
using Microsoft.EntityFrameworkCore;

namespace MedislotBackend.Services
{
    public class AdminDoctorListService : IAdminDoctorListService
    {
        private readonly AppDbContext _context;

        public AdminDoctorListService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<AdminDoctorListDto>> GetAllAsync()
        {
            return await _context.Doctors
                .Include(d => d.User)
                .Include(d => d.Department)
                .OrderBy(d => d.User.FullName)
                .Select(d => new AdminDoctorListDto
                {
                    Id = d.Id,
                    UserId = d.UserId,
                    FullName = d.User.FullName,
                    Email = d.User.Email,
                    DepartmentName = d.Department.Name,
                    Specialization = d.Specialization,
                    IsActive = d.User.IsActive
                })
                .ToListAsync();
        }
    }
}
