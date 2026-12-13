using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace MedislotBackend.Models
{
    [Index(nameof(Name), IsUnique = true)]
    public class Department
    {
        public Guid Id { get; set; } = Guid.NewGuid();

        [Required]
        public string Name { get; set; } = string.Empty;

        public string? Description { get; set; }
    }
}
