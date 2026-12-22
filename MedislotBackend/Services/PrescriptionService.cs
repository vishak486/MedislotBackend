using MedislotBackend.Data;
using MedislotBackend.Models;
using MedislotBackend.Models.Dtos;
using Microsoft.EntityFrameworkCore;
using Npgsql;

namespace MedislotBackend.Services
{
    public class PrescriptionService : IPrescriptionService
    {
        private readonly AppDbContext _context;

        public PrescriptionService(AppDbContext context)
        {
            _context = context;
        }

        // Loads prescriptions with names, then their medicine items in one query
        private async Task<List<PrescriptionDto>> BuildDtosAsync(
            IQueryable<Prescription> query)
        {
            var prescriptions = await query
                .AsNoTracking()
                .Include(p => p.Appointment).ThenInclude(a => a.Doctor).ThenInclude(d => d.User)
                .Include(p => p.Appointment).ThenInclude(a => a.Patient).ThenInclude(pt => pt.User)
                .OrderByDescending(p => p.CreatedAt)
                .ToListAsync();

            var ids = prescriptions.Select(p => p.Id).ToList();

            var items = await _context.PrescriptionItems
                .AsNoTracking()
                .Where(i => ids.Contains(i.PrescriptionId))
                .ToListAsync();

            return prescriptions
                .Select(p => ToDto(p, items.Where(i => i.PrescriptionId == p.Id).ToList()))
                .ToList();
        }

        private static PrescriptionDto ToDto(
            Prescription prescription, List<PrescriptionItem> items)
        {
            return new PrescriptionDto
            {
                Id = prescription.Id,
                AppointmentId = prescription.AppointmentId,
                AppointmentDate = prescription.Appointment.AppointmentDate,
                DoctorName = prescription.Appointment.Doctor.User.FullName,
                PatientName = prescription.Appointment.Patient.User.FullName,
                Diagnosis = prescription.Diagnosis,
                Notes = prescription.Notes,
                CreatedAt = prescription.CreatedAt,
                Items = items.Select(i => new PrescriptionItemDto
                {
                    MedicineName = i.MedicineName,
                    Dosage = i.Dosage,
                    Frequency = i.Frequency,
                    DurationDays = i.DurationDays,
                    Instructions = i.Instructions
                }).ToList()
            };
        }

        // Returns a single prescription or null
        private async Task<PrescriptionDto?> GetOneAsync(
            IQueryable<Prescription> query)
        {
            var list = await BuildDtosAsync(query);
            return list.FirstOrDefault();
        }

        public async Task<(PrescriptionDto? Data, string? Error)> CreateAsync(
            Guid doctorUserId, Guid appointmentId, SavePrescriptionDto dto)
        {
            await using var transaction =
                await _context.Database.BeginTransactionAsync();

            // Ownership: the appointment must belong to this doctor
            var appointment = await _context.Appointments
                .FirstOrDefaultAsync(a =>
                    a.Id == appointmentId && a.Doctor.UserId == doctorUserId);

            if (appointment == null)
                return (null, "NotFound");

            // Only consultations that are confirmed or completed
            if (appointment.Status is not ("Confirmed" or "Completed"))
                return (null, "InvalidStatus");

            // One prescription per appointment
            var exists = await _context.Prescriptions
                .AnyAsync(p => p.AppointmentId == appointmentId);

            if (exists)
                return (null, "Duplicate");

            var prescription = new Prescription
            {
                AppointmentId = appointmentId,
                Diagnosis = dto.Diagnosis.Trim(),
                Notes = dto.Notes?.Trim()
            };

            _context.Prescriptions.Add(prescription);

            foreach (var item in dto.Items)
            {
                _context.PrescriptionItems.Add(new PrescriptionItem
                {
                    PrescriptionId = prescription.Id,
                    MedicineName = item.MedicineName.Trim(),
                    Dosage = item.Dosage.Trim(),
                    Frequency = item.Frequency.Trim(),
                    DurationDays = item.DurationDays,
                    Instructions = item.Instructions?.Trim()
                });
            }

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateException ex)
                when (ex.InnerException is PostgresException { SqlState: "23505" })
            {
                // Database unique index on AppointmentId caught a duplicate
                return (null, "Duplicate");
            }

            await transaction.CommitAsync();

            var created = await GetOneAsync(
                _context.Prescriptions.Where(p => p.Id == prescription.Id));

            return (created, null);
        }

        public async Task<PrescriptionDto?> GetByAppointmentForDoctorAsync(
            Guid doctorUserId, Guid appointmentId)
        {
            return await GetOneAsync(_context.Prescriptions.Where(p =>
                p.AppointmentId == appointmentId &&
                p.Appointment.Doctor.UserId == doctorUserId));
        }

        public async Task<List<PrescriptionDto>> GetMyPrescriptionsAsync(
            Guid patientUserId)
        {
            return await BuildDtosAsync(_context.Prescriptions.Where(p =>
                p.Appointment.Patient.UserId == patientUserId));
        }

        public async Task<PrescriptionDto?> GetMyPrescriptionByIdAsync(
            Guid patientUserId, Guid prescriptionId)
        {
            return await GetOneAsync(_context.Prescriptions.Where(p =>
                p.Id == prescriptionId &&
                p.Appointment.Patient.UserId == patientUserId));
        }
    }
}
