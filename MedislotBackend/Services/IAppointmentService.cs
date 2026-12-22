using MedislotBackend.Models.Dtos;

namespace MedislotBackend.Services
{
    public interface IAppointmentService
    {
        Task<(AppointmentDto? Data, string? Error)> BookAsync(
            Guid userId, CreateAppointmentDto dto);
    }
}
