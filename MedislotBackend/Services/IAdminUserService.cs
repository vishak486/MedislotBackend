using MedislotBackend.Models.Dtos;

namespace MedislotBackend.Services
{
    public interface IAdminUserService
    {
        Task<string?> SetStatusAsync(Guid userId, bool isActive, Guid currentAdminId);
        Task<List<UserListDto>> GetUsersAsync(string? role, string? search);
    }
}
