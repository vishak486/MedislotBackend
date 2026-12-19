using System.ComponentModel.DataAnnotations;

namespace MedislotBackend.Models.Dtos
{
    public class SaveDoctorAvailabilityDto
    {
        [EnumDataType(typeof(DayOfWeek))]
        public required DayOfWeek DayOfWeek { get; set; }

        public required TimeOnly StartTime { get; set; }

        public required TimeOnly EndTime { get; set; }

        [Range(5, 120)]
        public required int SlotDurationMinutes { get; set; }
    }
}
