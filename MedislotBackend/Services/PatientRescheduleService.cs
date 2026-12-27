using MedislotBackend.Data;
using MedislotBackend.Models.Dtos;
using Microsoft.EntityFrameworkCore;
using Npgsql;

namespace MedislotBackend.Services
{
    public class PatientRescheduleService : IPatientRescheduleService
    {
        private static readonly TimeZoneInfo IstZone = TimeZoneInfo.FindSystemTimeZoneById("Asia/Kolkata");

        private readonly AppDbContext _context;
        private readonly IAuditService _auditService;

        public PatientRescheduleService(AppDbContext context, IAuditService auditService)
        {
            _context = context;
            _auditService = auditService;
        }

        private static RescheduleResult Fail(int statusCode, string error) =>
            new(false, statusCode, error);

        public async Task<RescheduleResult> RescheduleAsync(Guid userId, Guid appointmentId, RescheduleAppointmentDto dto)
        {
            // 1. Find the patient and their appointment
            var patient = await _context.Patients.FirstOrDefaultAsync(p => p.UserId == userId);
            if (patient is null)
                return Fail(404, "Patient profile not found.");

            var appointment = await _context.Appointments
                .FirstOrDefaultAsync(a => a.Id == appointmentId && a.PatientId == patient.Id);
            if (appointment is null)
                return Fail(404, "Appointment not found.");

            // 2. Check status
            if (appointment.Status != "Pending" && appointment.Status != "Confirmed")
                return Fail(400, "Only Pending or Confirmed appointments can be rescheduled.");

            // 3. Check the 2-hour rule (IST) for the current and new time
            var nowIst = TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, IstZone);
            var currentStart = appointment.AppointmentDate.ToDateTime(appointment.StartTime);
            if (currentStart <= nowIst.AddHours(2))
                return Fail(400, "Appointment can only be rescheduled more than 2 hours before the start time.");

            var newStart = dto.AppointmentDate.ToDateTime(dto.StartTime);
            if (newStart <= nowIst.AddHours(2))
                return Fail(400, "The new time must be more than 2 hours from now.");

            // 4. Keep the same duration as the original appointment
            var duration = appointment.EndTime.ToTimeSpan() - appointment.StartTime.ToTimeSpan();
            var newEndSpan = dto.StartTime.ToTimeSpan() + duration;
            if (newEndSpan >= TimeSpan.FromHours(24))
                return Fail(400, "The appointment cannot run past midnight.");

            var newEnd = TimeOnly.FromTimeSpan(newEndSpan);
            var doctorId = appointment.DoctorId;

            // 5. Check doctor working hours and leave
            var isWorkingHour = await _context.DoctorAvailability.AnyAsync(av =>
                av.DoctorId == doctorId &&
                av.DayOfWeek == dto.AppointmentDate.DayOfWeek &&
                av.StartTime <= dto.StartTime &&
                av.EndTime >= newEnd);
            if (!isWorkingHour)
                return Fail(400, "The doctor is not available at that time.");

            var isOnLeave = await _context.DoctorLeaves
                .AnyAsync(l => l.DoctorId == doctorId && l.LeaveDate == dto.AppointmentDate);
            if (isOnLeave)
                return Fail(400, "The doctor is on leave on that date.");

            // 6. Lock the doctor row and save inside a transaction
            await using var tx = await _context.Database.BeginTransactionAsync();
            try
            {
                await _context.Database.ExecuteSqlInterpolatedAsync(
                    $"SELECT 1 FROM \"Doctors\" WHERE \"Id\" = {doctorId} FOR UPDATE");

                // Conflict if the doctor OR the patient has another active appointment at that time
                var hasConflict = await _context.Appointments.AnyAsync(a =>
                    a.Id != appointment.Id &&
                    a.Status != "Cancelled" &&
                    a.AppointmentDate == dto.AppointmentDate &&
                    a.StartTime < newEnd &&
                    a.EndTime > dto.StartTime &&
                    (a.DoctorId == doctorId || a.PatientId == patient.Id));

                if (hasConflict)
                    return Fail(409, "That time is already booked for the doctor or for you.");

                appointment.AppointmentDate = dto.AppointmentDate;
                appointment.StartTime = dto.StartTime;
                appointment.EndTime = newEnd;
                appointment.UpdatedAt = DateTime.UtcNow;

                await _context.SaveChangesAsync();
                await tx.CommitAsync();

                await _auditService.LogAsync(userId, "Reschedule", "Appointment", appointment.Id);

                return new RescheduleResult(true, 200, null);
            }
            catch (DbUpdateException ex) when (ex.InnerException is PostgresException { SqlState: "23505" })
            {
                return Fail(409, "That time slot is already booked.");
            }
        }

    }
}
