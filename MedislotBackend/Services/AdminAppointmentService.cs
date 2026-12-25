using MedislotBackend.Data;
using MedislotBackend.Models.Dtos;
using Microsoft.EntityFrameworkCore;

namespace MedislotBackend.Services
{
    public class AdminAppointmentService : IAdminAppointmentService
    {
        private readonly AppDbContext _context;

        public AdminAppointmentService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<AppointmentDto>> GetAllAsync(DateOnly? date, string? status)
        {
            var query = _context.Appointments
                .Include(a => a.Doctor).ThenInclude(d => d.User)
                .Include(a => a.Doctor).ThenInclude(d => d.Department)
                .Include(a => a.Patient).ThenInclude(p => p.User)
                .AsQueryable();

            if (date.HasValue)
                query = query.Where(a => a.AppointmentDate == date.Value);

            if (!string.IsNullOrWhiteSpace(status))
                query = query.Where(a => a.Status == status);

            return await query
                .OrderBy(a => a.AppointmentDate)
                .ThenBy(a => a.StartTime)
                .Select(a => new AppointmentDto
                {
                    Id = a.Id,
                    DoctorId = a.DoctorId,
                    DoctorName = a.Doctor.User.FullName,
                    DepartmentName = a.Doctor.Department.Name,
                    PatientId = a.PatientId,
                    PatientName = a.Patient.User.FullName,
                    AppointmentDate = a.AppointmentDate,
                    StartTime = a.StartTime,
                    EndTime = a.EndTime,
                    Status = a.Status,
                    Reason = a.Reason,
                    CreatedAt = a.CreatedAt
                })
                .ToListAsync();
        }

    }
}
