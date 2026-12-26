using MedislotBackend.Models.Dtos;

namespace MedislotBackend.Services
{
    public record RescheduleResult(bool Success, int StatusCode, string? Error);

    public interface IPatientRescheduleService
    {
        Task<RescheduleResult> RescheduleAsync(Guid userId, Guid appointmentId, RescheduleAppointmentDto dto);
    }
}

