using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace MedislotBackend.Models
{
    [Index(nameof(AppointmentId), IsUnique = true)]
    public class Prescription
    {
        public Guid Id { get; set; } = Guid.NewGuid();

        public Guid AppointmentId { get; set; }

        public string Diagnosis { get; set; } = string.Empty;

        public string? Notes { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        [ForeignKey(nameof(AppointmentId))]
        public Appointment Appointment { get; set; } = null!;
    }
}
