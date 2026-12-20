using MedislotBackend.Data;
using MedislotBackend.Models.Dtos;
using Microsoft.EntityFrameworkCore;

namespace MedislotBackend.Services
{
    public class SlotService : ISlotService
    {
        private readonly AppDbContext _context;

        public SlotService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<(DoctorSlotsDto? Data, string? Error)>
            GetAvailableSlotsAsync(Guid doctorId, DateOnly date)
        {
            // 1. Get current Indian date and time
            var timeZone = TimeZoneInfo.FindSystemTimeZoneById(
                "Asia/Kolkata");

            var now = TimeZoneInfo.ConvertTimeFromUtc(
                DateTime.UtcNow, timeZone);

            var today = DateOnly.FromDateTime(now);
            var currentTime = TimeOnly.FromDateTime(now);

            // 2. Prevent past dates
            if (date < today)
                return (null, "PastDate");

            // 3. Check doctor exists and is active
            var doctor = await _context.Doctors
                .Where(d => d.Id == doctorId && d.User.IsActive)
                .Select(d => new
                {
                    d.Id,
                    d.User.FullName
                })
                .FirstOrDefaultAsync();

            if (doctor == null)
                return (null, "DoctorNotFound");

            var result = new DoctorSlotsDto
            {
                DoctorId = doctor.Id,
                DoctorName = doctor.FullName,
                Date = date
            };

            // 4. Check doctor leave
            var isOnLeave = await _context.DoctorLeaves
                .AnyAsync(l =>
                    l.DoctorId == doctorId &&
                    l.LeaveDate == date);

            if (isOnLeave)
                return (result, null);

            // 5. Get weekly availability
            var schedules = await _context.DoctorAvailability
                .AsNoTracking()
                .Where(a =>
                    a.DoctorId == doctorId &&
                    a.DayOfWeek == date.DayOfWeek)
                .OrderBy(a => a.StartTime)
                .ToListAsync();

            if (schedules.Count == 0)
                return (result, null);

            // 6. Get existing appointments
            var appointments = await _context.Appointments
                .Where(a =>
                    a.DoctorId == doctorId &&
                    a.AppointmentDate == date &&
                    a.Status != "Cancelled")
                .Select(a => new
                {
                    a.StartTime,
                    a.EndTime
                })
                .ToListAsync();

            // 7. Generate appointment slots
            foreach (var schedule in schedules)
            {
                if (schedule.SlotDurationMinutes <= 0 ||
                    schedule.StartTime >= schedule.EndTime)
                    continue;

                var slotStart = schedule.StartTime;

                var duration = TimeSpan.FromMinutes(
                    schedule.SlotDurationMinutes);

                while (slotStart < schedule.EndTime &&
                       schedule.EndTime - slotStart >= duration)
                {
                    var slotEnd = slotStart.Add(duration);

                    // Exclude past slots for today
                    var isPastSlot = date == today &&
                                     slotStart <= currentTime;

                    // Check whether slot overlaps a booking
                    var isBooked = appointments.Any(a =>
                        a.StartTime < slotEnd &&
                        a.EndTime > slotStart);

                    if (!isPastSlot && !isBooked)
                    {
                        result.AvailableSlots.Add(
                            new AvailableSlotDto
                            {
                                StartTime = slotStart,
                                EndTime = slotEnd
                            });
                    }

                    slotStart = slotEnd;
                }
            }

            return (result, null);
        }
    }
}
