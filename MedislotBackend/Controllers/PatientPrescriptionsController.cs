using System.Security.Claims;
using MedislotBackend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MedislotBackend.Controllers
{
    [Route("api/patient/prescriptions")]
    [ApiController]
    [Authorize(Roles = "Patient")]

    public class PatientPrescriptionsController : ControllerBase
    {
        private readonly IPrescriptionService _prescriptionService;

        public PatientPrescriptionsController(IPrescriptionService prescriptionService)
        {
            _prescriptionService = prescriptionService;
        }

        private bool TryGetUserId(out Guid userId)
        {
            return Guid.TryParse(
                User.FindFirstValue(ClaimTypes.NameIdentifier),
                out userId);
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            if (!TryGetUserId(out var userId))
                return Unauthorized();

            var result = await _prescriptionService.GetMyPrescriptionsAsync(userId);

            return Ok(result);
        }

        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            if (!TryGetUserId(out var userId))
                return Unauthorized();

            var result = await _prescriptionService
                .GetMyPrescriptionByIdAsync(userId, id);

            if (result == null)
                return NotFound("Prescription not found.");

            return Ok(result);
        }
    }
}
