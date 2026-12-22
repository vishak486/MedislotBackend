using MedislotBackend.Models.Dtos;

namespace MedislotBackend.Services
{
    public interface IPrescriptionService
    {
        Task<(PrescriptionDto? Data, string? Error)> CreateAsync(
            Guid doctorUserId, Guid appointmentId, SavePrescriptionDto dto);

        Task<PrescriptionDto?> GetByAppointmentForDoctorAsync(
            Guid doctorUserId, Guid appointmentId);

        Task<List<PrescriptionDto>> GetMyPrescriptionsAsync(Guid patientUserId);

        Task<PrescriptionDto?> GetMyPrescriptionByIdAsync(
            Guid patientUserId, Guid prescriptionId);
    }
}
