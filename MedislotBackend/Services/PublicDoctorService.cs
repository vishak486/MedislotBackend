using MedislotBackend.Data;
using MedislotBackend.Models.Dtos;
using Microsoft.EntityFrameworkCore;

namespace MedislotBackend.Services
{
    public class PublicDoctorService : IPublicDoctorService
    {
        private readonly AppDbContext _context;

        public PublicDoctorService(AppDbContext context)
        {
            _context = context;
        }

        private IQueryable<PublicDoctorDto> ActiveDoctors()
        {
            return _context.Doctors
                .AsNoTracking()
                .Where(d => d.User.IsActive)
                .Select(d => new PublicDoctorDto
                {
                    Id = d.Id,
                    FullName = d.User.FullName,
                    DepartmentId = d.DepartmentId,
                    DepartmentName = d.Department.Name,
                    Specialization = d.Specialization,
                    Qualification = d.Qualification,
                    ExperienceYears = d.ExperienceYears,
                    ConsultationFee = d.ConsultationFee,
                    Bio = d.Bio
                });
        }

        public async Task<PagedResultDto<PublicDoctorDto>> GetAllAsync(
        Guid? departmentId,
        string? search,
        int page,
        int pageSize)
        {
            var query = ActiveDoctors();

            // Filter by department
            if (departmentId.HasValue)
            {
                query = query.Where(d =>
                    d.DepartmentId == departmentId.Value);
            }

            // Search by name or specialization
            if (!string.IsNullOrWhiteSpace(search))
            {
                var term = search.Trim()
                    .Replace("!", "!!")
                    .Replace("%", "!%")
                    .Replace("_", "!_");

                var pattern = $"%{term}%";

                query = query.Where(d =>
                    EF.Functions.ILike(d.FullName, pattern, "!") ||
                    EF.Functions.ILike(d.Specialization, pattern, "!"));
            }

            // Pagination limits
            page = Math.Max(1, page);
            pageSize = Math.Clamp(pageSize, 1, 50);

            var result = new PagedResultDto<PublicDoctorDto>
            {
                TotalCount = await query.CountAsync(),
                Page = page,
                PageSize = pageSize
            };

            var skip = (page - 1L) * pageSize;

            if (skip >= result.TotalCount)
                return result;

            result.Items = await query
                .OrderBy(d => d.FullName)
                .ThenBy(d => d.Id)
                .Skip((int)skip)
                .Take(pageSize)
                .ToListAsync();

            return result;
        }

        public async Task<PublicDoctorDto?> GetByIdAsync(Guid id)
        {
            return await ActiveDoctors()
                .FirstOrDefaultAsync(d => d.Id == id);
        }
    }
}
