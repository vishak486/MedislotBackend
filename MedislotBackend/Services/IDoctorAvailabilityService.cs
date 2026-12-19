using MedislotBackend.Models.Dtos;

namespace MedislotBackend.Services
{
    public interface IDoctorAvailabilityService
    {
        Task<List<DoctorAvailabilityDto>> GetAllAsync(Guid userId);

        Task<(DoctorAvailabilityDto? Data, string? Error)> CreateAsync(
            Guid userId, SaveDoctorAvailabilityDto dto);

        Task<(DoctorAvailabilityDto? Data, string? Error)> UpdateAsync(
        Guid userId, Guid id, SaveDoctorAvailabilityDto dto);

        Task<string?> DeleteAsync(Guid userId, Guid id);
    }
}
