using MedislotBackend.Models.Dtos;

namespace MedislotBackend.Services
{
    public interface IAdminDoctorListService
    {
        Task<List<AdminDoctorListDto>> GetAllAsync();
    }
}
