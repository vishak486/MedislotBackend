
using MedislotBackend.Data;
using MedislotBackend.Models.Dtos;
using Microsoft.EntityFrameworkCore;

namespace MedislotBackend.Services
{
    public class PatientService : IPatientService
    {
        private readonly AppDbContext _context;

        public PatientService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<PatientProfileDto?> GetProfileAysnc(Guid userId)
        {
            var patient = await _context.Patients
                .Include(p => p.User)
                .FirstOrDefaultAsync(p => p.UserId == userId);

            if (patient == null)
                return null;

            return new PatientProfileDto
            {
                FullName = patient.User.FullName,
                Email = patient.User.Email,
                Phone = patient.User.Phone,
                DateOfBirth = patient.DateOfBirth,
                Gender = patient.Gender,
                BloodGroup = patient.BloodGroup,
                Address = patient.Address
            };
        }

        public async Task<bool> UpdateProfileAsync(
            Guid userId, UpdatePatientProfileDto dto)
        {
            var patient = await _context.Patients
                .Include(p => p.User)
                .FirstOrDefaultAsync(p => p.UserId == userId);

            if (patient == null)
                return false;

            patient.User.FullName = dto.FullName;
            patient.User.Phone = dto.Phone;
            patient.DateOfBirth = dto.DateOfBirth;
            patient.Gender = dto.Gender;
            patient.BloodGroup = dto.BloodGroup;
            patient.Address = dto.Address;

            await _context.SaveChangesAsync();

            return true;
        }
    }
}
