namespace MedislotBackend.Models.Dtos
{
    public class PrescriptionDto
    {
        public Guid Id { get; set; }

        public Guid AppointmentId { get; set; }
        public DateOnly AppointmentDate { get; set; }

        public string DoctorName { get; set; } = string.Empty;
        public string PatientName { get; set; } = string.Empty;

        public string Diagnosis { get; set; } = string.Empty;
        public string? Notes { get; set; }

        public DateTime CreatedAt { get; set; }

        public List<PrescriptionItemDto> Items { get; set; } = new();
    }
}
