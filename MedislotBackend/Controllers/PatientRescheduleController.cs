using System.Security.Claims;
using MedislotBackend.Models.Dtos;
using MedislotBackend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MedislotBackend.Controllers
{
    [ApiController]
    [Route("api/patient/appointments")]
    [Authorize(Roles = "Patient")]

    public class PatientRescheduleController : ControllerBase
    {
        private readonly IPatientRescheduleService _rescheduleService;

        public PatientRescheduleController(IPatientRescheduleService rescheduleService)
        {
            _rescheduleService = rescheduleService;
        }

        [HttpPatch("{id:guid}/reschedule")]
        public async Task<IActionResult> Reschedule(Guid id, [FromBody] RescheduleAppointmentDto dto)
        {
            var userId = Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            var result = await _rescheduleService.RescheduleAsync(userId, id, dto);

            if (!result.Success)
                return StatusCode(result.StatusCode, new { message = result.Error });

            return Ok(new { message = "Appointment rescheduled." });
        }
    }
}
