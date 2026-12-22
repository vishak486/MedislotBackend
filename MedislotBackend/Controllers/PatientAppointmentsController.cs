using System.Security.Claims;
using MedislotBackend.Models.Dtos;
using MedislotBackend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MedislotBackend.Controllers
{
    [Route("api/patient/appointments")]
    [ApiController]
    [Authorize(Roles = "Patient")]

    public class PatientAppointmentsController : ControllerBase
    {
        private readonly IAppointmentService _appointmentService;

        public PatientAppointmentsController(IAppointmentService appointmentService)
        {
            _appointmentService = appointmentService;
        }

        private IActionResult HandleError(string error)
        {
            return error switch
            {
                "PastDate" =>
                    BadRequest("Cannot book an appointment on a past date."),

                "PastTime" =>
                    BadRequest("Cannot book a time that has already passed."),

                "DoctorNotFound" =>
                    NotFound("Doctor not found."),

                "PatientNotFound" =>
                    NotFound("Patient profile not found."),

                "OnLeave" =>
                    Conflict("Doctor is on leave on this date."),

                "InvalidSlot" =>
                    BadRequest("Selected time is not a valid slot for this doctor."),

                "SlotTaken" =>
                    Conflict("This slot is already booked."),

                "PatientConflict" =>
                    Conflict("You already have an appointment at this time."),

                "NotFound" =>
                    NotFound("Appointment not found."),

                "NotCancellable" =>
                    BadRequest("This appointment cannot be cancelled."),

                "TooLate" =>
                    BadRequest("Appointments can only be cancelled at least 2 hours before the start time."),

                _ => Problem("An unexpected error occurred.")
            };
        }

        private bool TryGetUserId(out Guid userId)
        {
            return Guid.TryParse(
                User.FindFirstValue(ClaimTypes.NameIdentifier),
                out userId);
        }


        [HttpPost]
        public async Task<IActionResult> Book(CreateAppointmentDto dto)
        {
            if (!TryGetUserId(out var userId))
                return Unauthorized();

            var (data, error) = await _appointmentService.BookAsync(userId, dto);

            if (error != null)
                return HandleError(error);

            return StatusCode(201, data);
        }

        [HttpGet]
        public async Task<IActionResult> GetMyAppointments()
        {
            if (!TryGetUserId(out var userId))
                return Unauthorized();

            var result = await _appointmentService.GetMyAppointmentsAsync(userId);

            return Ok(result);
        }

        [HttpPatch("{id:guid}/cancel")]
        public async Task<IActionResult> Cancel(Guid id)
        {
            if (!TryGetUserId(out var userId))
                return Unauthorized();

            var (data, error) = await _appointmentService.CancelAsync(userId, id);

            if (error != null)
                return HandleError(error);

            return Ok(data);
        }

    }
}
