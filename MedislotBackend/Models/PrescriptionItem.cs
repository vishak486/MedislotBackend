using System.ComponentModel.DataAnnotations.Schema;

namespace MedislotBackend.Models
{
    public class PrescriptionItem
    {
        public Guid Id { get; set; } = Guid.NewGuid();

        public Guid PrescriptionId { get; set; }

        public string MedicineName { get; set; } = string.Empty;

        public string Dosage { get; set; } = string.Empty;

        public string Frequency { get; set; } = string.Empty;

        public int DurationDays { get; set; }

        public string? Instructions { get; set; }

        [ForeignKey(nameof(PrescriptionId))]
        public Prescription Prescription { get; set; } = null!;

    }
}
