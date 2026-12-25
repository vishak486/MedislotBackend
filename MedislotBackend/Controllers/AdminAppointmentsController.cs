using MedislotBackend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MedislotBackend.Controllers
{
    [ApiController]
    [Route("api/admin/appointments")]
    [Authorize(Roles = "Admin")]

    public class AdminAppointmentsController : ControllerBase
    {
        private readonly IAdminAppointmentService _adminAppointmentService;

        public AdminAppointmentsController(IAdminAppointmentService adminAppointmentService)
        {
            _adminAppointmentService = adminAppointmentService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery] DateOnly? date, [FromQuery] string? status)
        {
            var result = await _adminAppointmentService.GetAllAsync(date, status);
            return Ok(result);
        }
    }
}
