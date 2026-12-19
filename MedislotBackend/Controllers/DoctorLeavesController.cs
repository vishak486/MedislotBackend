using System.Security.Claims;
using MedislotBackend.Models.Dtos;
using MedislotBackend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MedislotBackend.Controllers
{
    [Route("api/doctor/leaves")]
    [ApiController]
    [Authorize(Roles = "Doctor")]

    public class DoctorLeavesController : ControllerBase
    {
        private readonly IDoctorLeaveService _leaveService;

        public DoctorLeavesController(IDoctorLeaveService leaveService)
        {
            _leaveService = leaveService;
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
                "DoctorNotFound" =>
                    NotFound("Doctor profile not found."),

                "NotFound" =>
                    NotFound("Leave record not found."),

                "PastDate" =>
                    BadRequest("Cannot apply for leave on a past date."),

                "DuplicateLeave" =>
                    Conflict("Leave already exists for this date."),

                "HasAppointments" =>
                    Conflict("Cannot apply for leave because active appointments exist."),

                _ => Problem("An unexpected error occurred.")
            };
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            if (!TryGetUserId(out var userId))
                return Unauthorized();

            var result = await _leaveService.GetAllAsync(userId);

            return Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateDoctorLeaveDto dto)
        {
            if (!TryGetUserId(out var userId))
                return Unauthorized();

            var (data, error) =
                await _leaveService.CreateAsync(userId, dto);

            if (error != null)
                return HandleError(error);

            return StatusCode(201, data);
        }

        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            if (!TryGetUserId(out var userId))
                return Unauthorized();

            var error = await _leaveService.DeleteAsync(userId, id);

            if (error != null)
                return HandleError(error);

            return NoContent();
        }
    }
}
