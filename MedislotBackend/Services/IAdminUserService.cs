namespace MedislotBackend.Services
{
    public interface IAdminUserService
    {
        Task<string?> SetStatusAsync(Guid userId, bool isActive, Guid currentAdminId);
    }
}
