using MedislotBackend.Data;
using MedislotBackend.Models;
using MedislotBackend.Models.Dtos;
using Microsoft.EntityFrameworkCore;
using Npgsql;

namespace MedislotBackend.Services
{
    public class AppointmentService : IAppointmentService
    {
        private readonly AppDbContext _context;
        private readonly IAuditService _auditService;

        public AppointmentService(AppDbContext context,IAuditService auditService)
        {
            _context = context;
            _auditService = auditService;
        }

        private static AppointmentDto ToDto(Appointment a)
        {
            return new AppointmentDto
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
            };
        }

        // Returns the end time if startTime is a valid slot in this schedule, otherwise null
        private static TimeOnly? GetSlotEnd(DoctorAvailability schedule, TimeOnly startTime)
        {
            var start = startTime.ToTimeSpan();
            var scheduleStart = schedule.StartTime.ToTimeSpan();
            var scheduleEnd = schedule.EndTime.ToTimeSpan();
            var duration = TimeSpan.FromMinutes(schedule.SlotDurationMinutes);

            if (start < scheduleStart)
                return null;

            // Must fall on a slot boundary (e.g. 09:00, 09:30, 10:00 for 30-minute slots)
            var offsetMinutes = (int)(start - scheduleStart).TotalMinutes;
            if (offsetMinutes % schedule.SlotDurationMinutes != 0)
                return null;

            var end = start + duration;

            // Slot must finish inside working hours
            if (end > scheduleEnd)
                return null;

            return TimeOnly.FromTimeSpan(end);
        }

        private async Task<AppointmentDto> LoadDtoAsync(Guid id)
        {
            var appointment = await _context.Appointments
                .AsNoTracking()
                .Include(a => a.Doctor).ThenInclude(d => d.User)
                .Include(a => a.Doctor).ThenInclude(d => d.Department)
                .Include(a => a.Patient).ThenInclude(p => p.User)
                .FirstAsync(a => a.Id == id);

            return ToDto(appointment);
        }

        public async Task<(AppointmentDto? Data, string? Error)> BookAsync(
            Guid userId, CreateAppointmentDto dto)
        {
            // 1. Current Indian date and time
            var timeZone = TimeZoneInfo.FindSystemTimeZoneById("Asia/Kolkata");
            var now = TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, timeZone);
            var today = DateOnly.FromDateTime(now);
            var currentTime = TimeOnly.FromDateTime(now);

            if (dto.AppointmentDate < today)
                return (null, "PastDate");

            if (dto.AppointmentDate == today && dto.StartTime <= currentTime)
                return (null, "PastTime");

            // 2. Doctor must exist and be active
            var doctorActive = await _context.Doctors
                .AnyAsync(d => d.Id == dto.DoctorId && d.User.IsActive);

            if (!doctorActive)
                return (null, "DoctorNotFound");

            await using var transaction =
                await _context.Database.BeginTransactionAsync();

            // 3. Patient profile
            var patient = await _context.Patients
                .FirstOrDefaultAsync(p => p.UserId == userId);

            if (patient == null)
                return (null, "PatientNotFound");

            // 4. Lock the doctor row so two bookings for the same doctor
            //    cannot run their checks at the same time
            await _context.Database.ExecuteSqlInterpolatedAsync(
                $@"SELECT 1 FROM ""Doctors"" WHERE ""Id"" = {dto.DoctorId} FOR UPDATE");

            // 5. Doctor on leave?
            var onLeave = await _context.DoctorLeaves.AnyAsync(l =>
                l.DoctorId == dto.DoctorId &&
                l.LeaveDate == dto.AppointmentDate);

            if (onLeave)
                return (null, "OnLeave");

            // 6. Does the requested start time match a valid slot?
            var schedules = await _context.DoctorAvailability
                .AsNoTracking()
                .Where(a =>
                    a.DoctorId == dto.DoctorId &&
                    a.DayOfWeek == dto.AppointmentDate.DayOfWeek)
                .ToListAsync();

            TimeOnly? endTime = null;

            foreach (var schedule in schedules)
            {
                endTime = GetSlotEnd(schedule, dto.StartTime);
                if (endTime != null)
                    break;
            }

            if (endTime == null)
                return (null, "InvalidSlot");

            // 7. Doctor already has an active booking in this time range?
            var doctorBusy = await _context.Appointments.AnyAsync(a =>
                a.DoctorId == dto.DoctorId &&
                a.AppointmentDate == dto.AppointmentDate &&
                a.Status != "Cancelled" &&
                a.StartTime < endTime &&
                a.EndTime > dto.StartTime);

            if (doctorBusy)
                return (null, "SlotTaken");

            // 8. Patient already has an active appointment at this time (with any doctor)?
            var patientBusy = await _context.Appointments.AnyAsync(a =>
                a.PatientId == patient.Id &&
                a.AppointmentDate == dto.AppointmentDate &&
                a.Status != "Cancelled" &&
                a.StartTime < endTime &&
                a.EndTime > dto.StartTime);

            if (patientBusy)
                return (null, "PatientConflict");

            // 9. Save the appointment
            var appointment = new Appointment
            {
                DoctorId = dto.DoctorId,
                PatientId = patient.Id,
                AppointmentDate = dto.AppointmentDate,
                StartTime = dto.StartTime,
                EndTime = endTime.Value,
                Status = "Pending",
                Reason = dto.Reason?.Trim()
            };

            _context.Appointments.Add(appointment);

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateException ex)
                when (ex.InnerException is PostgresException { SqlState: "23505" })
            {
                // Final safety net: the partial unique index rejected it
                return (null, "SlotTaken");
            }

            await transaction.CommitAsync();

            // 10. Reload with names for the response
            var created = await _context.Appointments
                .AsNoTracking()
                .Include(a => a.Doctor).ThenInclude(d => d.User)
                .Include(a => a.Doctor).ThenInclude(d => d.Department)
                .Include(a => a.Patient).ThenInclude(p => p.User)
                .FirstAsync(a => a.Id == appointment.Id);

            return (ToDto(created), null);
        }

        public async Task<List<AppointmentDto>> GetMyAppointmentsAsync(Guid userId)
        {
            var appointments = await _context.Appointments
                .AsNoTracking()
                .Where(a => a.Patient.UserId == userId)
                .Include(a => a.Doctor).ThenInclude(d => d.User)
                .Include(a => a.Doctor).ThenInclude(d => d.Department)
                .Include(a => a.Patient).ThenInclude(p => p.User)
                .OrderByDescending(a => a.AppointmentDate)
                .ThenByDescending(a => a.StartTime)
                .ToListAsync();

            return appointments.Select(ToDto).ToList();
        }

        public async Task<(AppointmentDto? Data, string? Error)> CancelAsync(
        Guid userId, Guid appointmentId)
        {
            // Ownership check: the appointment must belong to this patient
            var appointment = await _context.Appointments
                .Include(a => a.Patient)
                .FirstOrDefaultAsync(a =>
                    a.Id == appointmentId && a.Patient.UserId == userId);

            if (appointment == null)
                return (null, "NotFound");

            // Only active appointments can be cancelled
            if (appointment.Status is "Cancelled" or "Completed" or "NoShow")
                return (null, "NotCancellable");

            // 2-hour rule (Indian time)
            var timeZone = TimeZoneInfo.FindSystemTimeZoneById("Asia/Kolkata");
            var now = TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, timeZone);
            var appointmentStart = appointment.AppointmentDate.ToDateTime(appointment.StartTime);

            if (appointmentStart - now < TimeSpan.FromHours(2))
                return (null, "TooLate");

            appointment.Status = "Cancelled";
            appointment.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            await _auditService.LogAsync(userId, "Cancel", "Appointment", appointment.Id);

            return (await LoadDtoAsync(appointment.Id), null);
        }

        public async Task<List<AppointmentDto>> GetDoctorAppointmentsAsync(
    Guid userId, DateOnly? date, string? status)
        {
            var query = _context.Appointments
                .AsNoTracking()
                .Where(a => a.Doctor.UserId == userId);

            if (date.HasValue)
                query = query.Where(a => a.AppointmentDate == date.Value);

            if (!string.IsNullOrWhiteSpace(status))
                query = query.Where(a => a.Status == status);

            var appointments = await query
                .Include(a => a.Doctor).ThenInclude(d => d.User)
                .Include(a => a.Doctor).ThenInclude(d => d.Department)
                .Include(a => a.Patient).ThenInclude(p => p.User)
                .OrderBy(a => a.AppointmentDate)
                .ThenBy(a => a.StartTime)
                .ToListAsync();

            return appointments.Select(ToDto).ToList();
        }

        public async Task<(AppointmentDto? Data, string? Error)> UpdateStatusAsync(
        Guid userId, Guid appointmentId, string newStatus)
        {
            // Ownership check: the appointment must belong to this doctor
            var appointment = await _context.Appointments
                .FirstOrDefaultAsync(a =>
                    a.Id == appointmentId && a.Doctor.UserId == userId);

            if (appointment == null)
                return (null, "NotFound");

            // Allowed status changes
            var allowed = appointment.Status switch
            {
                "Pending" => newStatus is "Confirmed" or "Cancelled",
                "Confirmed" => newStatus is "Completed" or "NoShow" or "Cancelled",
                _ => false
            };

            if (!allowed)
                return (null, "InvalidTransition");

            appointment.Status = newStatus;
            appointment.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            await _auditService.LogAsync(userId, $"Status:{newStatus}", "Appointment", appointment.Id);

            return (await LoadDtoAsync(appointment.Id), null);
        }

    }
}
