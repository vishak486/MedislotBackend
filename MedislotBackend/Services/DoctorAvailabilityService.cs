using MedislotBackend.Data;
using MedislotBackend.Models.Dtos;
using Microsoft.EntityFrameworkCore;
using MedislotBackend.Models;

namespace MedislotBackend.Services
{
    public class DoctorAvailabilityService : IDoctorAvailabilityService
    {
        private readonly AppDbContext _context;

        public DoctorAvailabilityService(AppDbContext context)
        {
            _context = context;
        }

        private static DoctorAvailabilityDto ToDto(DoctorAvailability availability)
        {
            return new DoctorAvailabilityDto
            {
                Id = availability.Id,
                DayOfWeek = availability.DayOfWeek,
                StartTime = availability.StartTime,
                EndTime = availability.EndTime,
                SlotDurationMinutes = availability.SlotDurationMinutes
            };
        }

        public async Task<List<DoctorAvailabilityDto>> GetAllAsync(Guid userId)
        {
            return await _context.DoctorAvailability
                .Where(a => a.Doctor.UserId == userId)
                .OrderBy(a => a.DayOfWeek)
                .ThenBy(a => a.StartTime)
                .Select(a => new DoctorAvailabilityDto
                {
                    Id = a.Id,
                    DayOfWeek = a.DayOfWeek,
                    StartTime = a.StartTime,
                    EndTime = a.EndTime,
                    SlotDurationMinutes = a.SlotDurationMinutes
                })
                .ToListAsync();
        }

        public async Task<(DoctorAvailabilityDto? Data, string? Error)>
    CreateAsync(Guid userId, SaveDoctorAvailabilityDto dto)
        {
            // Validate working hours
            if (dto.StartTime >= dto.EndTime)
                return (null, "InvalidTime");

            // Validate slot duration
            var totalMinutes = (dto.EndTime - dto.StartTime).TotalMinutes;

            if (dto.SlotDurationMinutes < 5 ||
                dto.SlotDurationMinutes > 120 ||
                dto.SlotDurationMinutes > totalMinutes)
                return (null, "InvalidDuration");

            await using var transaction =
                await _context.Database.BeginTransactionAsync();

            // Lock the doctor row while checking and saving availability
            var doctor = await _context.Doctors
                .FromSqlInterpolated(
                    $@"SELECT * FROM ""Doctors""
                       WHERE ""UserId"" = {userId} FOR UPDATE")
                .SingleOrDefaultAsync();

            if (doctor == null)
                return (null, "DoctorNotFound");

            // Check overlapping schedules
            var overlap = await _context.DoctorAvailability
                .AnyAsync(a =>
                    a.DoctorId == doctor.Id &&
                    a.DayOfWeek == dto.DayOfWeek &&
                    a.StartTime < dto.EndTime &&
                    a.EndTime > dto.StartTime);

            if (overlap)
                return (null, "Overlap");

            var availability = new DoctorAvailability
            {
                DoctorId = doctor.Id,
                DayOfWeek = dto.DayOfWeek,
                StartTime = dto.StartTime,
                EndTime = dto.EndTime,
                SlotDurationMinutes = dto.SlotDurationMinutes
            };

            _context.DoctorAvailability.Add(availability);

            await _context.SaveChangesAsync();
            await transaction.CommitAsync();

            return (ToDto(availability), null);
        }

        public async Task<(DoctorAvailabilityDto? Data, string? Error)>
    UpdateAsync(Guid userId, Guid id, SaveDoctorAvailabilityDto dto)
        {
            if (dto.StartTime >= dto.EndTime)
                return (null, "InvalidTime");

            var totalMinutes = (dto.EndTime - dto.StartTime).TotalMinutes;

            if (dto.SlotDurationMinutes < 5 ||
                dto.SlotDurationMinutes > 120 ||
                dto.SlotDurationMinutes > totalMinutes)
                return (null, "InvalidDuration");

            await using var transaction =
                await _context.Database.BeginTransactionAsync();

            var doctor = await _context.Doctors
                .FromSqlInterpolated(
                    $@"SELECT * FROM ""Doctors""
               WHERE ""UserId"" = {userId} FOR UPDATE")
                .SingleOrDefaultAsync();

            if (doctor == null)
                return (null, "DoctorNotFound");

            var availability = await _context.DoctorAvailability
                .FirstOrDefaultAsync(a =>
                    a.Id == id && a.DoctorId == doctor.Id);

            if (availability == null)
                return (null, "NotFound");

            var overlap = await _context.DoctorAvailability
                .AnyAsync(a =>
                    a.Id != id &&
                    a.DoctorId == doctor.Id &&
                    a.DayOfWeek == dto.DayOfWeek &&
                    a.StartTime < dto.EndTime &&
                    a.EndTime > dto.StartTime);

            if (overlap)
                return (null, "Overlap");

            availability.DayOfWeek = dto.DayOfWeek;
            availability.StartTime = dto.StartTime;
            availability.EndTime = dto.EndTime;
            availability.SlotDurationMinutes = dto.SlotDurationMinutes;

            await _context.SaveChangesAsync();
            await transaction.CommitAsync();

            return (ToDto(availability), null);
        }

        public async Task<string?> DeleteAsync(Guid userId, Guid id)
        {
            await using var transaction =
                await _context.Database.BeginTransactionAsync();

            var doctor = await _context.Doctors
                .FromSqlInterpolated(
                    $@"SELECT * FROM ""Doctors""
               WHERE ""UserId"" = {userId} FOR UPDATE")
                .SingleOrDefaultAsync();

            if (doctor == null)
                return "DoctorNotFound";

            var availability = await _context.DoctorAvailability
                .FirstOrDefaultAsync(a =>
                    a.Id == id && a.DoctorId == doctor.Id);

            if (availability == null)
                return "NotFound";

            _context.DoctorAvailability.Remove(availability);

            await _context.SaveChangesAsync();
            await transaction.CommitAsync();

            return null;
        }

    }
}
