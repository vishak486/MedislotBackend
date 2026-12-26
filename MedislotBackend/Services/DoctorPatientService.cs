using MedislotBackend.Data;
using MedislotBackend.Models.Dtos;
using Microsoft.EntityFrameworkCore;

namespace MedislotBackend.Services
{
    public class DoctorPatientService : IDoctorPatientService
    {
        private readonly AppDbContext _context;

        public DoctorPatientService(AppDbContext context)
        {
            _context = context;
        }
        public async Task<List<AppointmentDto>> GetPatientHistoryAsync(Guid userId, Guid patientId)
        {
            // Find the doctor profile for the logged-in user
            var doctorId = await _context.Doctors
                .Where(d => d.UserId == userId)
                .Select(d => d.Id)
                .FirstOrDefaultAsync();

            if (doctorId == Guid.Empty)
                return new List<AppointmentDto>();

            return await _context.Appointments
                .Where(a => a.DoctorId == doctorId && a.PatientId == patientId)
                .OrderByDescending(a => a.AppointmentDate)
                .ThenByDescending(a => a.StartTime)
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
