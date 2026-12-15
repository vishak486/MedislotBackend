using MedislotBackend.Models.Dtos;

namespace MedislotBackend.Services
{
    public interface IPatientService
    {
        Task<PatientProfileDto?> GetProfileAysnc(Guid userId);
        Task<bool> UpdateProfileAsync(Guid userId, UpdatePatientProfileDto dto);
    }
}
