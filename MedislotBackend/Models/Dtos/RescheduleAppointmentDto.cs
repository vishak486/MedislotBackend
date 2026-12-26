namespace MedislotBackend.Models.Dtos
{
    public class RescheduleAppointmentDto
    {
        public DateOnly AppointmentDate { get; set; }
        public TimeOnly StartTime { get; set; }
    }
}
