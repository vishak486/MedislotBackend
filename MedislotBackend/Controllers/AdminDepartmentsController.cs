using MedislotBackend.Models.Dtos;
using MedislotBackend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MedislotBackend.Controllers
{
    [Route("api/admin/departments")]
    [ApiController]
    [Authorize(Roles = "Admin")]

    public class AdminDepartmentsController : ControllerBase
    {
        private readonly IDepartmentService _departmentService;

        public AdminDepartmentsController(IDepartmentService departmentService)
        {
            _departmentService = departmentService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _departmentService.GetAllAsync());
        }

        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var result = await _departmentService.GetByIdAsync(id);
            if (result == null)
                return NotFound("Department not found.");

            return Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> Create(SaveDepartmentDto dto)
        {
            var (data, error) = await _departmentService.CreateAsync(dto);

            if (error == "Duplicate")
                return Conflict("A department with this name already exists.");

            return CreatedAtAction(nameof(GetById), new { id = data!.Id }, data);
        }

        [HttpPut("{id:guid}")]
        public async Task<IActionResult> Update(Guid id, SaveDepartmentDto dto)
        {
            var (data, error) = await _departmentService.UpdateAsync(id, dto);

            if (error == "NotFound")
                return NotFound("Department not found.");
            if (error == "Duplicate")
                return Conflict("A department with this name already exists.");

            return Ok(data);
        }

        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var error = await _departmentService.DeleteAsync(id);

            if (error == "NotFound")
                return NotFound("Department not found.");
            if (error == "InUse")
                return Conflict("Cannot delete a department that has doctors.");

            return NoContent();
        }
    }
}
