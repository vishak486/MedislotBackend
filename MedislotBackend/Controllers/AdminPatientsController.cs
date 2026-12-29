using MedislotBackend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MedislotBackend.Controllers
{
    [ApiController]
    [Route("api/admin/patients")]
    [Authorize(Roles = "Admin")]

    public class AdminPatientsController : ControllerBase
    {
        private readonly IAdminPatientListService _patientListService;

        public AdminPatientsController(IAdminPatientListService patientListService)
        {
            _patientListService = patientListService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery] string? search)
        {
            var patients = await _patientListService.GetAllAsync(search);
            return Ok(patients);
        }
    }
}
