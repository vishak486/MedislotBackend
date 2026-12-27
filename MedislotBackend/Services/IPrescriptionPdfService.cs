using MedislotBackend.Models.Dtos;

namespace MedislotBackend.Services
{
    public interface IPrescriptionPdfService
    {
        byte[] Generate(PrescriptionDto prescription);
    }
}
