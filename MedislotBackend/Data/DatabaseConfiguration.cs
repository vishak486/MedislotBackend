using MedislotBackend.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace MedislotBackend.Data
{
    public class DatabaseConfiguration
    {
        public static void Configure(ModelBuilder modelBuilder)
        {
            // Only needed for DateTime? (Patient.DateOfBirth) - forces UTC for PostgreSQL
            var utcConverter = new ValueConverter<DateTime?, DateTime?>(
                v => v.HasValue ? DateTime.SpecifyKind(v.Value, DateTimeKind.Utc) : v,
                v => v.HasValue ? DateTime.SpecifyKind(v.Value, DateTimeKind.Utc) : v);

            modelBuilder.Entity<Patient>()
                .Property(p => p.DateOfBirth)
                .HasConversion(utcConverter);

            // Prevent double booking (partial unique index)
            modelBuilder.Entity<Appointment>()
                .HasIndex(a => new
                {
                    a.DoctorId,
                    a.AppointmentDate,
                    a.StartTime
                })
                .IsUnique()
                .HasFilter("\"Status\" <> 'Cancelled'");
        }
    }
}