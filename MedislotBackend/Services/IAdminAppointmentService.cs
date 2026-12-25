using MedislotBackend.Models.Dtos;

namespace MedislotBackend.Services
{
    public interface IAdminAppointmentService
    {
        Task<List<AppointmentDto>> GetAllAsync(DateOnly? date, string? status);
    }
}
