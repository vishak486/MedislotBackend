using System.ComponentModel.DataAnnotations;

namespace MedislotBackend.Models.Dtos
{
    public class CreateDoctorLeaveDto
    {
        public required DateOnly LeaveDate { get; set; }

        [StringLength(500)]
        public string? Reason { get; set; }
    }
}
