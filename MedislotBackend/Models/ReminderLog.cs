using System.ComponentModel.DataAnnotations.Schema;

namespace MedislotBackend.Models
{
    public class ReminderLog
    {
        public Guid Id { get; set; } = Guid.NewGuid();

        public Guid AppointmentId { get; set; }

        public string ReminderType { get; set; } = string.Empty;

        public DateTime? SentAt { get; set; }

        public string Status { get; set; } = string.Empty;

        [ForeignKey(nameof(AppointmentId))]
        public Appointment Appointment { get; set; } = null!;
    }
}
