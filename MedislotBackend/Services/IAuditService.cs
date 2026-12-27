namespace MedislotBackend.Services
{
    public interface IAuditService
    {
        Task LogAsync(Guid? userId, string action, string entityName, Guid entityId);
    }
}
