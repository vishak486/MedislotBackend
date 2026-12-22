using System.ComponentModel.DataAnnotations;

namespace MedislotBackend.Models.Dtos
{
    public class CreateAppointmentDto
    {
        public required Guid DoctorId { get; set; }

        public required DateOnly AppointmentDate { get; set; }

        public required TimeOnly StartTime { get; set; }

        [StringLength(500)]
        public string? Reason { get; set; }
    }
}
