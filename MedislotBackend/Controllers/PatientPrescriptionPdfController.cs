using System.Security.Claims;
using MedislotBackend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MedislotBackend.Controllers
{
    [ApiController]
    [Route("api/patient/prescriptions")]
    [Authorize(Roles = "Patient")]

    public class PatientPrescriptionPdfController : ControllerBase
    {
        private readonly IPrescriptionService _prescriptionService;
        private readonly IPrescriptionPdfService _pdfService;

        public PatientPrescriptionPdfController(
           IPrescriptionService prescriptionService,
           IPrescriptionPdfService pdfService)
        {
            _prescriptionService = prescriptionService;
            _pdfService = pdfService;
        }

        [HttpGet("{id:guid}/pdf")]
        public async Task<IActionResult> DownloadPdf(Guid id)
        {
            var userId = Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var prescription = await _prescriptionService.GetMyPrescriptionByIdAsync(userId, id);
            if (prescription is null)
                return NotFound(new { message = "Prescription not found." });

            var pdf = _pdfService.Generate(prescription);

            return File(pdf, "application/pdf", $"prescription-{id}.pdf");
        }
    }
}
