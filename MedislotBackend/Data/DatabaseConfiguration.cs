using MedislotBackend.Models;
using Microsoft.EntityFrameworkCore;

namespace MedislotBackend.Data
{
    public class DatabaseConfiguration
    {
        public static void Configure(ModelBuilder modelBuilder)
        {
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
