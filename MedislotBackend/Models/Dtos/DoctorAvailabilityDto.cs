namespace MedislotBackend.Models.Dtos
{
    public class DoctorAvailabilityDto
    {
        public Guid Id { get; set; }

        public DayOfWeek DayOfWeek { get; set; }

        public string DayName => DayOfWeek.ToString();

        public TimeOnly StartTime { get; set; }

        public TimeOnly EndTime { get; set; }

        public int SlotDurationMinutes { get; set; }
    }
}
