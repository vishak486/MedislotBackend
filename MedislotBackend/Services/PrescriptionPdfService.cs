using MedislotBackend.Models.Dtos;
using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;

namespace MedislotBackend.Services
{
    public class PrescriptionPdfService : IPrescriptionPdfService
    {
        public byte[] Generate(PrescriptionDto prescription)
        {
            var document = Document.Create(container =>
            {
                container.Page(page =>
                {
                    page.Size(PageSizes.A4);
                    page.Margin(40);
                    page.DefaultTextStyle(x => x.FontSize(11));

                    // Header
                    page.Header().Column(col =>
                    {
                        col.Item().Text("MediSlot Clinic").FontSize(18).Bold();
                        col.Item().Text("Prescription").FontSize(14);
                        col.Item().PaddingTop(10).LineHorizontal(1);
                    });

                    // Body
                    page.Content().PaddingVertical(15).Column(col =>
                    {
                        col.Spacing(6);

                        col.Item().Text($"Doctor: {prescription.DoctorName}");
                        col.Item().Text($"Patient: {prescription.PatientName}");
                        col.Item().Text($"Appointment date: {prescription.AppointmentDate:dd MMM yyyy}");
                        col.Item().Text($"Diagnosis: {prescription.Diagnosis}");

                        if (!string.IsNullOrWhiteSpace(prescription.Notes))
                            col.Item().Text($"Notes: {prescription.Notes}");

                        col.Item().PaddingTop(10).Text("Medicines").Bold();

                        col.Item().Table(table =>
                        {
                            table.ColumnsDefinition(columns =>
                            {
                                columns.RelativeColumn(3);
                                columns.RelativeColumn(2);
                                columns.RelativeColumn(2);
                                columns.RelativeColumn(1);
                                columns.RelativeColumn(3);
                            });

                            table.Header(header =>
                            {
                                header.Cell().Text("Medicine").Bold();
                                header.Cell().Text("Dosage").Bold();
                                header.Cell().Text("Frequency").Bold();
                                header.Cell().Text("Days").Bold();
                                header.Cell().Text("Instructions").Bold();
                            });

                            foreach (var item in prescription.Items)
                            {
                                table.Cell().Text(item.MedicineName);
                                table.Cell().Text(item.Dosage);
                                table.Cell().Text(item.Frequency);
                                table.Cell().Text(item.DurationDays.ToString());
                                table.Cell().Text(item.Instructions ?? "-");
                            }
                        });
                    });

                    // Footer
                    page.Footer().AlignCenter()
                        .Text($"Generated on {DateTime.UtcNow:dd MMM yyyy HH:mm} UTC")
                        .FontSize(9);
                });
            });

            return document.GeneratePdf();
        }
    }
}
