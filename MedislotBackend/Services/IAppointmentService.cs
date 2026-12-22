using MedislotBackend.Models.Dtos;

namespace MedislotBackend.Services
{
    public interface IAppointmentService
    {
        Task<(AppointmentDto? Data, string? Error)> BookAsync(
            Guid userId, CreateAppointmentDto dto);

        Task<List<AppointmentDto>> GetMyAppointmentsAsync(Guid userId);

        Task<(AppointmentDto? Data, string? Error)> CancelAsync(Guid userId, Guid appointmentId);
    }
}
