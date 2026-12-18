using MedislotBackend.Models.Dtos;

namespace MedislotBackend.Services
{
    public interface IAdminDoctorService
    {
        Task<DoctorDto?> GetByIdAsync(Guid id);
        Task<(DoctorDto? Data, string? Error)> CreateAsync(CreateDoctorDto dto);
        Task<(DoctorDto? Data, string? Error)> UpdateAsync(Guid id, UpdateDoctorDto dto);
    }
}
