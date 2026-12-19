using System.Security.Claims;
using MedislotBackend.Models.Dtos;
using MedislotBackend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MedislotBackend.Controllers
{
    [Route("api/doctor/availability")]
    [ApiController]
    [Authorize(Roles = "Doctor")]

    public class DoctorAvailabilityController : ControllerBase
    {
        private readonly IDoctorAvailabilityService _availabilityService;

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
                    NotFound("Availability not found."),

                "InvalidTime" =>
                    BadRequest("Start time must be before end time."),

                "InvalidDuration" =>
                    BadRequest("Invalid slot duration."),

                "Overlap" =>
                    Conflict("Availability overlaps with an existing schedule."),

                _ => Problem("An unexpected error occurred.")
            };
        }

        public DoctorAvailabilityController(
            IDoctorAvailabilityService availabilityService)
        {
            _availabilityService = availabilityService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            if (!TryGetUserId(out var userId))
                return Unauthorized();

            var result = await _availabilityService.GetAllAsync(userId);

            return Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> Create(
            SaveDoctorAvailabilityDto dto)
        {
            if (!TryGetUserId(out var userId))
                return Unauthorized();

            var (data, error) =
                await _availabilityService.CreateAsync(userId, dto);

            if (error != null)
                return HandleError(error);

            return StatusCode(201, data);
        }

        [HttpPut("{id:guid}")]
        public async Task<IActionResult> Update(
           Guid id, SaveDoctorAvailabilityDto dto)
        {
            if (!TryGetUserId(out var userId))
                return Unauthorized();

            var (data, error) =
                await _availabilityService.UpdateAsync(userId, id, dto);

            if (error != null)
                return HandleError(error);

            return Ok(data);
        }

        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            if (!TryGetUserId(out var userId))
                return Unauthorized();

            var error =
                await _availabilityService.DeleteAsync(userId, id);

            if (error != null)
                return HandleError(error);

            return NoContent();
        }

    }
}
