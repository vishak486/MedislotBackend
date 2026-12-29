using MedislotBackend.Models.Dtos;

namespace MedislotBackend.Services
{
    public interface IAdminPatientListService
    {
        Task<List<AdminPatientListDto>> GetAllAsync(string? search);
    }
}
