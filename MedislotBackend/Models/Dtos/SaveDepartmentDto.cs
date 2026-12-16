using System.ComponentModel.DataAnnotations;

namespace MedislotBackend.Models.Dtos
{
    public class SaveDepartmentDto
    {
        [Required]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;

        [StringLength(500)]
        public string? Description { get; set; }
    }
}
