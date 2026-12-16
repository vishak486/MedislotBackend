using MedislotBackend.Models.Dtos;

namespace MedislotBackend.Services
{
    public interface IDepartmentService
    {
        Task<List<DepartmentDto>> GetAllAsync();
        Task<DepartmentDto?> GetByIdAsync(Guid id);
        Task<(DepartmentDto? Data, string? Error)> CreateAsync(SaveDepartmentDto dto);
        Task<(DepartmentDto? Data, string? Error)> UpdateAsync(Guid id, SaveDepartmentDto dto);
        Task<string?> DeleteAsync(Guid id);
    }
}
