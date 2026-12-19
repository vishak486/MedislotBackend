using MedislotBackend.Models.Dtos;

namespace MedislotBackend.Services
{
    public interface IDoctorLeaveService
    {
        Task<List<DoctorLeaveDto>> GetAllAsync(Guid userId);

        Task<(DoctorLeaveDto? Data, string? Error)> CreateAsync(
            Guid userId, CreateDoctorLeaveDto dto);

        Task<string?> DeleteAsync(Guid userId, Guid id);
    }
}
