namespace MedislotBackend.Models.Dtos
{
    public class AppointmentDto
    {
        public Guid Id { get; set; }

        public Guid DoctorId { get; set; }
        public string DoctorName { get; set; } = string.Empty;
        public string DepartmentName { get; set; } = string.Empty;

        public Guid PatientId { get; set; }
        public string PatientName { get; set; } = string.Empty;

        public DateOnly AppointmentDate { get; set; }
        public TimeOnly StartTime { get; set; }
        public TimeOnly EndTime { get; set; }

        public string Status { get; set; } = string.Empty;
        public string? Reason { get; set; }

        public DateTime CreatedAt { get; set; }
    }
}
