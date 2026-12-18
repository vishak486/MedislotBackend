using MedislotBackend.Data;
using MedislotBackend.Models;
using MedislotBackend.Models.Dtos;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace MedislotBackend.Services
{
    public class AdminDoctorService : IAdminDoctorService
    {
        private readonly AppDbContext _context;
        private readonly IPasswordHasher<User> _passwordHasher;

        public AdminDoctorService(AppDbContext context, IPasswordHasher<User> passwordHasher)
        {
            _context = context;
            _passwordHasher = passwordHasher;
        }

        // Needs doctor.User and doctor.Department to be loaded
        private static DoctorDto ToDto(Doctor d) => new()
        {
            Id = d.Id,
            UserId = d.UserId,
            FullName = d.User.FullName,
            Email = d.User.Email,
            Phone = d.User.Phone,
            IsActive = d.User.IsActive,
            DepartmentId = d.DepartmentId,
            DepartmentName = d.Department.Name,
            Specialization = d.Specialization,
            Qualification = d.Qualification,
            ExperienceYears = d.ExperienceYears,
            ConsultationFee = d.ConsultationFee,
            Bio = d.Bio
        };


        public async Task<DoctorDto?> GetByIdAsync(Guid id)
        {
            var doctor = await _context.Doctors
                .Include(d => d.User)
                .Include(d => d.Department)
                .FirstOrDefaultAsync(d => d.Id == id);

            return doctor == null ? null : ToDto(doctor);
        }

        public async Task<(DoctorDto? Data, string? Error)> CreateAsync(CreateDoctorDto dto)
        {
            var email = dto.Email.Trim();

            if (await _context.Users.AnyAsync(u => u.Email.ToLower() == email.ToLower()))
                return (null, "DuplicateEmail");

            var department = await _context.Departments.FindAsync(dto.DepartmentId);
            if (department == null)
                return (null, "DepartmentNotFound");

            // 1. Login account
            var user = new User
            {
                FullName = dto.FullName.Trim(),
                Email = email,
                Phone = dto.Phone,
                Role = "Doctor"
            };
            user.PasswordHash = _passwordHasher.HashPassword(user, dto.Password);

            // 2. Doctor profile linked to that account
            var doctor = new Doctor
            {
                User = user,
                Department = department,
                Specialization = dto.Specialization,
                Qualification = dto.Qualification,
                ExperienceYears = dto.ExperienceYears,
                ConsultationFee = dto.ConsultationFee,
                Bio = dto.Bio
            };

            _context.Doctors.Add(doctor);       // User is saved too (it is linked)
            await _context.SaveChangesAsync();  // one save = both rows or none

            return (ToDto(doctor), null);
        }

        public async Task<(DoctorDto? Data, string? Error)> UpdateAsync(Guid id, UpdateDoctorDto dto)
        {
            var doctor = await _context.Doctors
                .Include(d => d.User)
                .Include(d => d.Department)
                .FirstOrDefaultAsync(d => d.Id == id);

            if (doctor == null)
                return (null, "NotFound");

            var department = await _context.Departments.FindAsync(dto.DepartmentId);
            if (department == null)
                return (null, "DepartmentNotFound");

            doctor.User.FullName = dto.FullName.Trim();
            doctor.User.Phone = dto.Phone;
            doctor.Department = department;
            doctor.Specialization = dto.Specialization;
            doctor.Qualification = dto.Qualification;
            doctor.ExperienceYears = dto.ExperienceYears;
            doctor.ConsultationFee = dto.ConsultationFee;
            doctor.Bio = dto.Bio;

            await _context.SaveChangesAsync();

            return (ToDto(doctor), null);
        }
    }
}
