using System.ComponentModel.DataAnnotations;

namespace MedislotBackend.Models.Dtos
{
    public class UpdateAppointmentStatusDto
    {
        [Required]
        [RegularExpression("^(Confirmed|Completed|Cancelled|NoShow)$",
            ErrorMessage = "Status must be Confirmed, Completed, Cancelled or NoShow.")]
        public required string Status { get; set; }
    }
}
