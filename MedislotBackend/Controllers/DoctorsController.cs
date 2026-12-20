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
        private readonly ISlotService _slotService;


        public DoctorsController(IPublicDoctorService doctorService, ISlotService slotService)
        {
            _doctorService = doctorService;
            _slotService = slotService;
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

        [HttpGet("{id:guid}/slots")]
        public async Task<IActionResult> GetAvailableSlots(
        Guid id, [FromQuery] DateOnly? date)
        {
            if (date == null)
                return BadRequest("Date is required.");

            var (data, error) = await _slotService
                .GetAvailableSlotsAsync(id, date.Value);

            if (error == "DoctorNotFound")
                return NotFound("Doctor not found.");

            if (error == "PastDate")
                return BadRequest("Cannot select a past date.");

            return Ok(data);
        }
    }
}
