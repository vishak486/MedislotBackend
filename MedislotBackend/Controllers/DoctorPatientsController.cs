using System.Security.Claims;
using MedislotBackend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MedislotBackend.Controllers
{
    [ApiController]
    [Route("api/doctor/patients")]
    [Authorize(Roles = "Doctor")]

    public class DoctorPatientsController : ControllerBase
    {
        private readonly IDoctorPatientService _doctorPatientService;

        public DoctorPatientsController(IDoctorPatientService doctorPatientService)
        {
            _doctorPatientService = doctorPatientService;
        }

        [HttpGet("{patientId:guid}/history")]
        public async Task<IActionResult> GetHistory(Guid patientId)
        {
            var userId = Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            var history = await _doctorPatientService.GetPatientHistoryAsync(userId, patientId);
            return Ok(history);
        }
    }
}
