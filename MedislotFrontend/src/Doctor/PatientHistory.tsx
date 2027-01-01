import { Link } from "react-router-dom";
import PageHeader from "../Components/PageHeader";
import Avatar from "../Components/Avatar";
import StatusBadge from "../Components/StatusBadge";

function PatientHistory() {
  return (
    <>
      <PageHeader
        title="Patient History"
        subtitle="Past visits and prescriptions for this patient."
        action={
          <Link to="/doctor/patients" className="btn btn-outline-secondary">
            <i className="bi bi-arrow-left me-2"></i>
            Back to patients
          </Link>
        }
      />

      <div className="row g-4">
        {/* Patient summary */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center">
              <div className="d-flex justify-content-center mb-3">
                <Avatar name="Anita Thomas" size={96} />
              </div>
              <h5 className="fw-bold mb-1">Anita Thomas</h5>
              <small className="text-muted d-block mb-3">anita.thomas@gmail.com</small>

              <ul className="list-unstyled mb-0 text-start">
                <li className="d-flex justify-content-between py-2 border-top">
                  <span className="text-muted">Total visits</span>
                  <span className="fw-semibold">4</span>
                </li>
                <li className="d-flex justify-content-between py-2 border-top">
                  <span className="text-muted">Last visit</span>
                  <span className="fw-semibold">28 Jun 2026</span>
                </li>
                <li className="d-flex justify-content-between py-2 border-top">
                  <span className="text-muted">Phone</span>
                  <span className="fw-semibold">+91 98765 43210</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Visits */}
        <div className="col-lg-8">
          {/* Visit 1: completed with prescription */}
          <div className="card border-0 shadow-sm mb-3">
            <div className="card-body">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <div>
                  <i className="bi bi-calendar-event me-2"></i>
                  <span className="fw-semibold">28 Jun 2026</span>
                  <i className="bi bi-clock ms-3 me-2"></i>
                  9:30 AM
                </div>
                <StatusBadge status="Completed" />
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

          {/* Visit 2: completed, no prescription yet */}
          <div className="card border-0 shadow-sm mb-3">
            <div className="card-body">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <div>
                  <i className="bi bi-calendar-event me-2"></i>
                  <span className="fw-semibold">02 May 2026</span>
                  <i className="bi bi-clock ms-3 me-2"></i>
                  10:00 AM
                </div>
                <StatusBadge status="Completed" />
              </div>

              <p className="text-muted mb-3">No prescription written for this visit.</p>
              <Link
                to="/doctor/prescription/1"
                className="btn btn-outline-primary btn-sm"
              >
                <i className="bi bi-file-earmark-medical me-1"></i>
                Write prescription
              </Link>
            </div>
          </div>

          {/* Visit 3: cancelled */}
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                <div>
                  <i className="bi bi-calendar-event me-2"></i>
                  <span className="fw-semibold">10 Apr 2026</span>
                  <i className="bi bi-clock ms-3 me-2"></i>
                  11:30 AM
                </div>
                <StatusBadge status="Cancelled" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PatientHistory;