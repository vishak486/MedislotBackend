using MedislotBackend.Models.Dtos;

namespace MedislotBackend.Services
{
    public interface ISlotService
    {
        Task<(DoctorSlotsDto? Data, string? Error)> GetAvailableSlotsAsync(
            Guid doctorId, DateOnly date);
    }
}
