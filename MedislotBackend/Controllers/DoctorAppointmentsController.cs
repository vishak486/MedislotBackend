using System.Security.Claims;
using MedislotBackend.Models.Dtos;
using MedislotBackend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MedislotBackend.Controllers
{
    [Route("api/doctor/appointments")]
    [ApiController]
    [Authorize(Roles = "Doctor")]

    public class DoctorAppointmentsController : ControllerBase
    {
        private readonly IAppointmentService _appointmentService;

        public DoctorAppointmentsController(IAppointmentService appointmentService)
        {
            _appointmentService = appointmentService;
        }

        private bool TryGetUserId(out Guid userId)
        {
            return Guid.TryParse(
                User.FindFirstValue(ClaimTypes.NameIdentifier),
                out userId);
        }

        private IActionResult HandleError(string error)
        {
            return error switch
            {
                "NotFound" =>
                    NotFound("Appointment not found."),

                "InvalidTransition" =>
                    BadRequest("This status change is not allowed."),

                _ => Problem("An unexpected error occurred.")
            };
        }

        [HttpGet]
        public async Task<IActionResult> GetAppointments(
            [FromQuery] DateOnly? date,
            [FromQuery] string? status)
        {
            if (!TryGetUserId(out var userId))
                return Unauthorized();

            var result = await _appointmentService
                .GetDoctorAppointmentsAsync(userId, date, status);

            return Ok(result);
        }

        [HttpPatch("{id:guid}/status")]
        public async Task<IActionResult> UpdateStatus(
           Guid id, UpdateAppointmentStatusDto dto)
        {
            if (!TryGetUserId(out var userId))
                return Unauthorized();

            var (data, error) = await _appointmentService
                .UpdateStatusAsync(userId, id, dto.Status);

            if (error != null)
                return HandleError(error);

            return Ok(data);
        }

    }
}
