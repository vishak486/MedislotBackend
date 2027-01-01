import { Button } from "react-bootstrap";
import PageHeader from "../Components/PageHeader";
import Avatar from "../Components/Avatar";

function MyPrescriptions() {
  return (
    <>
      <PageHeader
        title="My Prescriptions"
        subtitle="View your prescriptions and download them as PDF."
      />

      {/* Prescription 1 */}
      <div className="card border-0 shadow-sm mb-3">
        <div className="card-body">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
            <div className="d-flex align-items-center gap-3">
              <Avatar name="Rahul Das" size={56} />
              <div>
                <div className="fw-semibold">Dr. Rahul Das</div>
                <small className="text-muted">Neurology</small>
                <div className="mt-1">
                  <i className="bi bi-calendar-event me-2"></i>
                  12 Jun 2026
                </div>
              </div>
            </div>

            <Button variant="outline-primary" size="sm">
              <i className="bi bi-download me-2"></i>
              Download PDF
            </Button>
          </div>

          <div className="mb-3">
            <div className="text-muted small mb-1">Diagnosis</div>
            <div className="fw-semibold">Tension headache</div>
          </div>

          <div className="text-muted small mb-2">Medicines</div>
          <ul className="list-group list-group-flush mb-3">
            <li className="list-group-item px-0">
              <div className="fw-semibold">Paracetamol 500mg</div>
              <small className="text-muted">Twice a day · 5 days · After food</small>
            </li>
            <li className="list-group-item px-0">
              <div className="fw-semibold">Vitamin B12</div>
              <small className="text-muted">Once a day · 30 days · After breakfast</small>
            </li>
          </ul>

          <div>
            <div className="text-muted small mb-1">Notes</div>
            <div>Drink plenty of water and get enough sleep.</div>
          </div>
        </div>
      </div>

      {/* Prescription 2 */}
      <div className="card border-0 shadow-sm mb-3">
        <div className="card-body">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
            <div className="d-flex align-items-center gap-3">
              <Avatar name="Arjun Menon" size={56} />
              <div>
                <div className="fw-semibold">Dr. Arjun Menon</div>
                <small className="text-muted">Cardiology</small>
                <div className="mt-1">
                  <i className="bi bi-calendar-event me-2"></i>
                  02 May 2026
                </div>
              </div>
            </div>

            <Button variant="outline-primary" size="sm">
              <i className="bi bi-download me-2"></i>
              Download PDF
            </Button>
          </div>

          <div className="mb-3">
            <div className="text-muted small mb-1">Diagnosis</div>
            <div className="fw-semibold">Mild hypertension</div>
          </div>

          <div className="text-muted small mb-2">Medicines</div>
          <ul className="list-group list-group-flush mb-3">
            <li className="list-group-item px-0">
              <div className="fw-semibold">Amlodipine 5mg</div>
              <small className="text-muted">Once a day · 30 days · Morning</small>
            </li>
          </ul>

          <div>
            <div className="text-muted small mb-1">Notes</div>
            <div>Reduce salt intake and review after one month.</div>
          </div>
        </div>
      </div>
    </>
  );
}

export default MyPrescriptions;