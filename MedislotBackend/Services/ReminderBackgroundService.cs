using MedislotBackend.Data;
using MedislotBackend.Models;
using Microsoft.EntityFrameworkCore;

namespace MedislotBackend.Services
{
    public class ReminderBackgroundService : BackgroundService
    {
        private static readonly TimeSpan Interval = TimeSpan.FromMinutes(5);

        private readonly IServiceScopeFactory _scopeFactory;
        private readonly ILogger<ReminderBackgroundService> _logger;

        public ReminderBackgroundService(
            IServiceScopeFactory scopeFactory,
            ILogger<ReminderBackgroundService> logger)
        {
            _scopeFactory = scopeFactory;
            _logger = logger;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            // Give the app time to finish starting up
            await Task.Delay(TimeSpan.FromSeconds(10), stoppingToken);

            using var timer = new PeriodicTimer(Interval);

            while (await timer.WaitForNextTickAsync(stoppingToken))
            {
                try
                {
                    await ProcessRemindersAsync(stoppingToken);
                }
                catch (Exception ex) when (!stoppingToken.IsCancellationRequested)
                {
                    _logger.LogError(ex, "Reminder job failed.");
                }
            }
        }

        private async Task ProcessRemindersAsync(CancellationToken ct)
        {
            // Background services are singletons, so create a scope for the DbContext
            using var scope = _scopeFactory.CreateScope();
            var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            var emailService = scope.ServiceProvider.GetRequiredService<IEmailService>();

            var timeZone = TimeZoneInfo.FindSystemTimeZoneById("Asia/Kolkata");
            var now = TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, timeZone);
            var today = DateOnly.FromDateTime(now);
            var lastDay = DateOnly.FromDateTime(now.AddHours(25));

            // Upcoming active appointments in the next ~25 hours
            var appointments = await context.Appointments
                .Where(a =>
                    (a.Status == "Pending" || a.Status == "Confirmed") &&
                    a.AppointmentDate >= today &&
                    a.AppointmentDate <= lastDay)
                .Include(a => a.Patient).ThenInclude(p => p.User)
                .Include(a => a.Doctor).ThenInclude(d => d.User)
                .ToListAsync(ct);

            if (appointments.Count == 0)
                return;

            // Reminders already sent (so we never send twice)
            var ids = appointments.Select(a => a.Id).ToList();

            var alreadySent = (await context.ReminderLogs
                .Where(r => ids.Contains(r.AppointmentId))
                .Select(r => new { r.AppointmentId, r.ReminderType })
                .ToListAsync(ct))
                .Select(r => (r.AppointmentId, r.ReminderType))
                .ToHashSet();

            foreach (var appt in appointments)
            {
                var start = appt.AppointmentDate.ToDateTime(appt.StartTime);
                var minutesLeft = (start - now).TotalMinutes;

                var due = new List<string>();

                if (minutesLeft > 0 && minutesLeft <= 60)
                    due.Add("1h");

                if (minutesLeft > 1380 && minutesLeft <= 1440)
                    due.Add("24h");

                foreach (var type in due)
                {
                    if (alreadySent.Contains((appt.Id, type)))
                        continue;

                    try
                    {
                        await emailService.SendAsync(
                            appt.Patient.User.Email,
                            BuildSubject(type),
                            BuildBody(type, appt.Doctor.User.FullName,
                                appt.AppointmentDate, appt.StartTime));

                        context.ReminderLogs.Add(new ReminderLog
                        {
                            AppointmentId = appt.Id,
                            ReminderType = type,
                            SentAt = DateTime.UtcNow,
                            Status = "Sent"
                        });

                        await context.SaveChangesAsync(ct);
                        alreadySent.Add((appt.Id, type));

                        _logger.LogInformation(
                            "Sent {Type} reminder for appointment {Id}", type, appt.Id);
                    }
                    catch (Exception ex)
                    {
                        // Not logged, so the next run will retry
                        _logger.LogError(ex,
                            "Failed to send {Type} reminder for appointment {Id}",
                            type, appt.Id);
                    }
                }
            }
        }

        private static string BuildSubject(string type) =>
           type == "24h"
               ? "Reminder: Your appointment is tomorrow"
               : "Reminder: Your appointment is in 1 hour";

        private static string BuildBody(
            string type, string doctorName, DateOnly date, TimeOnly time)
        {
            var when = type == "24h" ? "tomorrow" : "in about 1 hour";

            return $@"
                <h3>MediSlot Appointment Reminder</h3>
                <p>You have an appointment with <b>{doctorName}</b> {when}.</p>
                <p><b>Date:</b> {date:dd MMM yyyy}<br/>
                   <b>Time:</b> {time:hh\:mm}</p>
                <p>Please arrive a few minutes early.</p>";
        }
    }
}
