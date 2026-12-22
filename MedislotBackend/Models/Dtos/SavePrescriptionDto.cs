using System.ComponentModel.DataAnnotations;

namespace MedislotBackend.Models.Dtos
{
    public class SavePrescriptionDto
    {
        [Required]
        [StringLength(500)]
        public string Diagnosis { get; set; } = string.Empty;

        [StringLength(2000)]
        public string? Notes { get; set; }

        [Required]
        [MinLength(1, ErrorMessage = "At least one medicine is required.")]
        public List<PrescriptionItemDto> Items { get; set; } = new();
    }
}
