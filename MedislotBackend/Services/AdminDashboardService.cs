using MedislotBackend.Data;
using MedislotBackend.Models.Dtos;
using Microsoft.EntityFrameworkCore;

namespace MedislotBackend.Services
{
    public class AdminDashboardService : IAdminDashboardService
    {
        private readonly AppDbContext _context;

        public AdminDashboardService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<AdminDashboardDto> GetDashboardAsync()
        {
            var timeZone = TimeZoneInfo.FindSystemTimeZoneById("Asia/Kolkata");

            var today = DateOnly.FromDateTime(
                TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, timeZone));

            var dashboard = new AdminDashboardDto
            {
                TotalDoctors = await _context.Doctors.CountAsync(),

                TotalPatients = await _context.Patients.CountAsync(),

                TotalDepartments = await _context.Departments.CountAsync(),

                TotalAppointments = await _context.Appointments.CountAsync(),

                TodayAppointments = await _context.Appointments
                    .CountAsync(a => a.AppointmentDate == today),

                PendingAppointments = await _context.Appointments
                    .CountAsync(a => a.Status == "Pending"),

                ConfirmedAppointments = await _context.Appointments
                    .CountAsync(a => a.Status == "Confirmed"),

                CompletedAppointments = await _context.Appointments
                    .CountAsync(a => a.Status == "Completed"),

                CancelledAppointments = await _context.Appointments
                    .CountAsync(a => a.Status == "Cancelled"),

                NoShowAppointments = await _context.Appointments
                    .CountAsync(a => a.Status == "NoShow")
            };

            return dashboard;
        }
    }
}
