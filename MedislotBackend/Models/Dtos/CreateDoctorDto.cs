using System.ComponentModel.DataAnnotations;

namespace MedislotBackend.Models.Dtos
{
    public class CreateDoctorDto
    {
        [Required]
        public string FullName { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required]
        [MinLength(6)]
        public string Password { get; set; } = string.Empty;

        public string Phone { get; set; } = string.Empty;

        // Doctor profile part
        [Required]
        public Guid DepartmentId { get; set; }

        [Required]
        public string Specialization { get; set; } = string.Empty;

        [Required]
        public string Qualification { get; set; } = string.Empty;

        [Range(0, 60)]
        public int ExperienceYears { get; set; }

        [Range(0, 100000)]
        public decimal ConsultationFee { get; set; }

        public string? Bio { get; set; }
    }
}
