namespace MedislotBackend.Services
{
    public interface IPasswordResetService
    {
        Task ForgotPasswordAsync(string email);
        Task<bool> ResetPasswordAsync(string token, string newPassword);
    }
}
