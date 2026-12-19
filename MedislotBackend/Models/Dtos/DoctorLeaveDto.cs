namespace MedislotBackend.Models.Dtos
{
    public class DoctorLeaveDto
    {
        public Guid Id { get; set; }

        public DateOnly LeaveDate { get; set; }

        public string DayName => LeaveDate.DayOfWeek.ToString();

        public string? Reason { get; set; }
    }
}
