using MedislotBackend.Data;
using MedislotBackend.Models;
using MedislotBackend.Models.Dtos;
using Microsoft.EntityFrameworkCore;

namespace MedislotBackend.Services
{
    public class DoctorLeaveService : IDoctorLeaveService
    {
        private readonly AppDbContext _context;

        public DoctorLeaveService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<DoctorLeaveDto>> GetAllAsync(Guid userId)
        {
            return await _context.DoctorLeaves
                .Where(l => l.Doctor.UserId == userId)
                .OrderBy(l => l.LeaveDate)
                .Select(l => new DoctorLeaveDto
                {
                    Id = l.Id,
                    LeaveDate = l.LeaveDate,
                    Reason = l.Reason
                })
                .ToListAsync();
        }

        public async Task<(DoctorLeaveDto? Data, string? Error)>
            CreateAsync(Guid userId, CreateDoctorLeaveDto dto)
        {
            var timeZone = TimeZoneInfo.FindSystemTimeZoneById(
                "Asia/Kolkata");

            var today = DateOnly.FromDateTime(
                TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, timeZone));

            // Prevent past leave dates
            if (dto.LeaveDate < today)
                return (null, "PastDate");

            await using var transaction =
                await _context.Database.BeginTransactionAsync();

            // Lock doctor record
            var doctor = await _context.Doctors
                .FromSqlInterpolated(
                    $@"SELECT * FROM ""Doctors""
                       WHERE ""UserId"" = {userId} FOR UPDATE")
                .SingleOrDefaultAsync();

            if (doctor == null)
                return (null, "DoctorNotFound");

            // Check duplicate leave
            var leaveExists = await _context.DoctorLeaves
                .AnyAsync(l =>
                    l.DoctorId == doctor.Id &&
                    l.LeaveDate == dto.LeaveDate);

            if (leaveExists)
                return (null, "DuplicateLeave");

            // Check existing active appointments
            var hasAppointments = await _context.Appointments
                .AnyAsync(a =>
                    a.DoctorId == doctor.Id &&
                    a.AppointmentDate == dto.LeaveDate &&
                    (a.Status == "Pending" ||
                     a.Status == "Confirmed"));

            if (hasAppointments)
                return (null, "HasAppointments");

            var leave = new DoctorLeave
            {
                DoctorId = doctor.Id,
                LeaveDate = dto.LeaveDate,
                Reason = dto.Reason?.Trim()
            };

            _context.DoctorLeaves.Add(leave);

            await _context.SaveChangesAsync();
            await transaction.CommitAsync();

            return (new DoctorLeaveDto
            {
                Id = leave.Id,
                LeaveDate = leave.LeaveDate,
                Reason = leave.Reason
            }, null);
        }

        public async Task<string?> DeleteAsync(Guid userId, Guid id)
        {
            var leave = await _context.DoctorLeaves
                .FirstOrDefaultAsync(l =>
                    l.Id == id &&
                    l.Doctor.UserId == userId);

            if (leave == null)
                return "NotFound";

            _context.DoctorLeaves.Remove(leave);

            await _context.SaveChangesAsync();

            return null;
        }
    }
}
