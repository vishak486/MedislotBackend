using MedislotBackend.Models.Dtos;
using MedislotBackend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MedislotBackend.Controllers
{
    [Route("api/admin/doctors")]
    [ApiController]
    [Authorize(Roles = "Admin")]

    public class AdminDoctorsController : ControllerBase
    {
        private readonly IAdminDoctorService _doctorService;
        private readonly IAdminDoctorListService _adminDoctorListService;

        public AdminDoctorsController(IAdminDoctorService doctorService, IAdminDoctorListService adminDoctorListService)
        {
            _doctorService = doctorService;
            _adminDoctorListService = adminDoctorListService;
        }

        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var result = await _doctorService.GetByIdAsync(id);
            if (result == null)
                return NotFound("Doctor not found.");

            return Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateDoctorDto dto)
        {
            var (data, error) = await _doctorService.CreateAsync(dto);

            if (error == "DuplicateEmail")
                return Conflict("A user with this email already exists.");
            if (error == "DepartmentNotFound")
                return BadRequest("Department not found.");

            return CreatedAtAction(nameof(GetById), new { id = data!.Id }, data);
        }

        [HttpPut("{id:guid}")]
        public async Task<IActionResult> Update(Guid id, UpdateDoctorDto dto)
        {
            var (data, error) = await _doctorService.UpdateAsync(id, dto);

            if (error == "NotFound")
                return NotFound("Doctor not found.");
            if (error == "DepartmentNotFound")
                return BadRequest("Department not found.");

            return Ok(data);
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var doctors = await _adminDoctorListService.GetAllAsync();
            return Ok(doctors);
        }

    }
}
