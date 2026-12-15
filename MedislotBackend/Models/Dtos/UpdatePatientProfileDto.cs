using System.ComponentModel.DataAnnotations;

namespace MedislotBackend.Models.Dtos
{
    public class UpdatePatientProfileDto
    {
        [Required]
        public string FullName { get; set; } = string.Empty;

        public string Phone { get; set; } = string.Empty;

        public DateTime? DateOfBirth { get; set; }

        public string? Gender { get; set; }

        public string? BloodGroup { get; set; }

        public string? Address { get; set; }
    }
}
