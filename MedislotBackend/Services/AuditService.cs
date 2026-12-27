using MedislotBackend.Data;
using MedislotBackend.Models;

namespace MedislotBackend.Services
{
    public class AuditService : IAuditService
    {
        private readonly AppDbContext _context;

        public AuditService(AppDbContext context)
        {
            _context = context;
        }

        public async Task LogAsync(Guid? userId, string action, string entityName, Guid entityId)
        {
            _context.AuditLogs.Add(new AuditLog
            {
                UserId = userId,
                Action = action,
                EntityName = entityName,
                EntityId = entityId
            });

            await _context.SaveChangesAsync();
        }
    }
}
