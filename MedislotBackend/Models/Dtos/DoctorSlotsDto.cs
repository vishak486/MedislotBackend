namespace MedislotBackend.Models.Dtos
{
    public class DoctorSlotsDto
    {
        public Guid DoctorId { get; set; }

        public string DoctorName { get; set; } = string.Empty;

        public DateOnly Date { get; set; }

        public string DayName => Date.DayOfWeek.ToString();

        public List<AvailableSlotDto> AvailableSlots { get; set; } = new();

        public int TotalSlots => AvailableSlots.Count;
    }
}
