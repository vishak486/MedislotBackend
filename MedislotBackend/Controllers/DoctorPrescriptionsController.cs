using System.Security.Claims;
using MedislotBackend.Models.Dtos;
using MedislotBackend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MedislotBackend.Controllers
{
    [Route("api/doctor")]
    [ApiController]
    [Authorize(Roles = "Doctor")]

    public class DoctorPrescriptionsController : ControllerBase
    {
        private readonly IPrescriptionService _prescriptionService;

        public DoctorPrescriptionsController(IPrescriptionService prescriptionService)
        {
            _prescriptionService = prescriptionService;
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

                "InvalidStatus" =>
                    BadRequest("Prescriptions can only be written for Confirmed or Completed appointments."),

                "Duplicate" =>
                    Conflict("A prescription already exists for this appointment."),

                _ => Problem("An unexpected error occurred.")
            };
        }

        [HttpPost("appointments/{id:guid}/prescription")]
        public async Task<IActionResult> Create(Guid id, SavePrescriptionDto dto)
        {
            if (!TryGetUserId(out var userId))
                return Unauthorized();

            var (data, error) = await _prescriptionService
                .CreateAsync(userId, id, dto);

            if (error != null)
                return HandleError(error);

            return StatusCode(201, data);
        }

        [HttpGet("appointments/{id:guid}/prescription")]
        public async Task<IActionResult> GetByAppointment(Guid id)
        {
            if (!TryGetUserId(out var userId))
                return Unauthorized();

            var result = await _prescriptionService
                .GetByAppointmentForDoctorAsync(userId, id);

            if (result == null)
                return NotFound("Prescription not found.");

            return Ok(result);
        }

    }
}
