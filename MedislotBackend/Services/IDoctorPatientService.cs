using MedislotBackend.Models.Dtos;

namespace MedislotBackend.Services
{
    public interface IDoctorPatientService
    {
        Task<List<AppointmentDto>> GetPatientHistoryAsync(Guid userId, Guid patientId);
    }
}
