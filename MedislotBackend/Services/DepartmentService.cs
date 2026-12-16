using MedislotBackend.Data;
using MedislotBackend.Models;
using MedislotBackend.Models.Dtos;
using Microsoft.EntityFrameworkCore;

namespace MedislotBackend.Services
{
    public class DepartmentService : IDepartmentService
    {
        private readonly AppDbContext _context;

        public DepartmentService(AppDbContext context)
        {
            _context = context;
        }
        public async Task<List<DepartmentDto>> GetAllAsync()
        {
            return await _context.Departments
                .OrderBy(d => d.Name)
                .Select(d => new DepartmentDto
                {
                    Id = d.Id,
                    Name = d.Name,
                    Description = d.Description
                }).ToListAsync();
        }
        public async Task<DepartmentDto?> GetByIdAsync(Guid id)
        {
            var department = await _context.Departments.FindAsync(id);
            return department == null ? null : ToDto(department);
        }

        public async Task<(DepartmentDto? Data, string? Error)> CreateAsync(SaveDepartmentDto dto)
        {
            var name = dto.Name.Trim();

            if (await _context.Departments.AnyAsync(d => d.Name.ToLower() == name.ToLower()))
                return (null, "Duplicate");

            var department = new Department
            {
                Name = name,
                Description = dto.Description
            };

            _context.Departments.Add(department);
            await _context.SaveChangesAsync();

            return (ToDto(department), null);
        }

        public async Task<(DepartmentDto? Data, string? Error)> UpdateAsync(Guid id, SaveDepartmentDto dto)
        {
            var department = await _context.Departments.FindAsync(id);
            if (department == null)
                return (null, "NotFound");

            var name = dto.Name.Trim();

            // Another department (different Id) already uses this name?
            if (await _context.Departments.AnyAsync(d => d.Id != id && d.Name.ToLower() == name.ToLower()))
                return (null, "Duplicate");

            department.Name = name;
            department.Description = dto.Description;
            await _context.SaveChangesAsync();

            return (ToDto(department), null);
        }

        public async Task<string?> DeleteAsync(Guid id)
        {
            var department = await _context.Departments.FindAsync(id);
            if (department == null)
                return "NotFound";

            // Doctors -> Department uses cascade delete, so block deleting a department that has doctors
            if (await _context.Doctors.AnyAsync(d => d.DepartmentId == id))
                return "InUse";

            _context.Departments.Remove(department);
            await _context.SaveChangesAsync();

            return null; // null = success
        }

        private static DepartmentDto ToDto(Department d) => new()
        {
            Id = d.Id,
            Name = d.Name,
            Description = d.Description
        };
    }
}
