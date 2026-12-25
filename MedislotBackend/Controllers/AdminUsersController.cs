using System.Security.Claims;
using MedislotBackend.Models.Dtos;
using MedislotBackend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MedislotBackend.Controllers
{
    [Route("api/admin/users")]
    [ApiController]
    [Authorize(Roles = "Admin")]
    public class AdminUsersController : ControllerBase
    {
        private readonly IAdminUserService _userService;

        public AdminUsersController(IAdminUserService userService)
        {
            _userService = userService;
        }

        [HttpPatch("{id:guid}/status")]
        public async Task<IActionResult> UpdateStatus(
            Guid id, UpdateUserStatusDto dto)
        {
            if (!Guid.TryParse(
                User.FindFirstValue(ClaimTypes.NameIdentifier),
                out var currentAdminId))
                return Unauthorized();

            var error = await _userService.SetStatusAsync(
                id, dto.IsActive, currentAdminId);

            if (error == "NotFound")
                return NotFound("User not found.");

            if (error == "CannotModifySelf")
                return BadRequest("You cannot modify your own account status.");

            return Ok(dto.IsActive
                ? "User activated successfully."
                : "User deactivated successfully.");
        }

        [HttpGet]
        public async Task<IActionResult> GetUsers([FromQuery] string? role, [FromQuery] string? search)
        {
            var users = await _userService.GetUsersAsync(role, search);
            return Ok(users);
        }
    }
}
