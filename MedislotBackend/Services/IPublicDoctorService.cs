using MedislotBackend.Models.Dtos;

namespace MedislotBackend.Services
{
    public interface IPublicDoctorService
    {
        Task<PagedResultDto<PublicDoctorDto>> GetAllAsync(
            Guid? departmentId,
            string? search,
            int page,
            int pageSize);

        Task<PublicDoctorDto?> GetByIdAsync(Guid id);
    }
}
