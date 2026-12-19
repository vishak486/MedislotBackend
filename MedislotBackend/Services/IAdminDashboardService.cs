using MedislotBackend.Models.Dtos;

namespace MedislotBackend.Services
{
    public interface IAdminDashboardService
    {
        Task<AdminDashboardDto> GetDashboardAsync();
    }
}
