namespace MedislotBackend.Models.Dtos
{
    public class DoctorDto
    {
        public Guid Id { get; set; }          // Doctor.Id (used in /api/doctors/{id})
        public Guid UserId { get; set; }      // User.Id (used for activate/deactivate)
        public string FullName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
        public bool IsActive { get; set; }

        public Guid DepartmentId { get; set; }
        public string DepartmentName { get; set; } = string.Empty;

        public string Specialization { get; set; } = string.Empty;
        public string Qualification { get; set; } = string.Empty;
        public int ExperienceYears { get; set; }
        public decimal ConsultationFee { get; set; }
        public string? Bio { get; set; }
    }
}
