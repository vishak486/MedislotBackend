using MedislotBackend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MedislotBackend.Controllers
{
    [Route("api/doctors")]
    [ApiController]
    [AllowAnonymous]

    public class DoctorsController : ControllerBase
    {
        private readonly IPublicDoctorService _doctorService;

        public DoctorsController(IPublicDoctorService doctorService)
        {
            _doctorService = doctorService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll(
            [FromQuery] Guid? departmentId,
            [FromQuery] string? search,
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 10)
        {
            var result = await _doctorService.GetAllAsync(
                departmentId, search, page, pageSize);

            return Ok(result);
        }

        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var result = await _doctorService.GetByIdAsync(id);

            if (result == null)
                return NotFound("Doctor not found.");

            return Ok(result);
        }
    }
}
