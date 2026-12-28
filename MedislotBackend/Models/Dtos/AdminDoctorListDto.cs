namespace MedislotBackend.Models.Dtos
{
    public class AdminDoctorListDto
    {
        public Guid Id { get; set; }
        public Guid UserId { get; set; }
        public string FullName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string DepartmentName { get; set; } = string.Empty;
        public string? Specialization { get; set; }
        public bool IsActive { get; set; }
    }
}
