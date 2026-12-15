using MedislotBackend.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace MedislotBackend.Data
{
    public class DatabaseConfiguration
    {
        public static void Configure(ModelBuilder modelBuilder)
        {
            // Correct converter that actually converts Unspecified/Local to UTC
            var dateTimeConverter = new ValueConverter<DateTime?, DateTime?>(
                v => v.HasValue
                    ? (v.Value.Kind == DateTimeKind.Utc
                        ? v.Value
                        : v.Value.ToUniversalTime())  // ← Actually converts the time
                    : (DateTime?)null,
                v => v.HasValue
                    ? DateTime.SpecifyKind(v.Value, DateTimeKind.Utc)
                    : (DateTime?)null);

            // Apply to User entity
            modelBuilder.Entity<User>()
                .Property(u => u.CreatedAt)
                .HasConversion(new ValueConverter<DateTime, DateTime>(
                    v => v.Kind == DateTimeKind.Utc
                        ? v
                        : v.ToUniversalTime(),
                    v => DateTime.SpecifyKind(v, DateTimeKind.Utc)));

            // Apply to Patient entity
            modelBuilder.Entity<Patient>()
                .Property(p => p.DateOfBirth)
                .HasConversion(dateTimeConverter);

            // Apply to Appointment entity
            modelBuilder.Entity<Appointment>()
                .Property(a => a.AppointmentDate)
                .HasConversion(dateTimeConverter);

            // Unique index for appointments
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