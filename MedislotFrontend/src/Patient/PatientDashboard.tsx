import { Link } from "react-router-dom";
import { Table } from "react-bootstrap";
import PageHeader from "../Components/PageHeader";
import StatCard from "../Components/StatCard";
import StatusBadge from "../Components/StatusBadge";
import Avatar from "../Components/Avatar";

function PatientDashboard() {
  return (
    <>
      <PageHeader
        title="Good morning, Anita"
        subtitle="Here is a summary of your appointments and prescriptions."
        action={
          <Link to="/patient/book" className="btn btn-primary">
            <i className="bi bi-calendar-plus me-2"></i>
            Book Appointment
        </Link>
        }
      />

      {/* Stats */}
      <div className="row g-4 mb-4">
        <div className="col-sm-6 col-xl-3">
          <StatCard icon="bi-calendar-check" label="Upcoming" value="2" tone="teal" />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard icon="bi-check-circle" label="Completed" value="8" tone="green" />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard icon="bi-x-circle" label="Cancelled" value="1" tone="rose" />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard icon="bi-file-earmark-medical" label="Prescriptions" value="5" tone="violet" />
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          {/* Next appointment */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Next appointment</h5>
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
                <div className="d-flex align-items-center gap-3">
                  <Avatar name="Arjun Menon" size={56} />
                  <div>
                    <div className="fw-semibold">Dr. Arjun Menon</div>
                    <small className="text-muted">Cardiology</small>
                    <div className="mt-1">
                      <i className="bi bi-calendar-event me-2"></i>
                      28 Jun 2026
                      <i className="bi bi-clock ms-3 me-2"></i>
                      9:30 AM
                    </div>
                  </div>
                </div>
                <StatusBadge status="Confirmed" />
              </div>
            </div>
          </div>

          {/* Recent appointments */}
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0">Recent appointments</h5>
              <Link to="/patient/appointments">View all</Link>
            </div>
            <div className="table-responsive">
              <Table hover className="align-middle mb-0">
                <thead>
                  <tr>
                    <th>Doctor</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="fw-semibold">Dr. Arjun Menon</div>
                      <small className="text-muted">Cardiology</small>
                    </td>
                    <td>28 Jun 2026</td>
                    <td>9:30 AM</td>
                    <td>
                      <StatusBadge status="Confirmed" />
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="fw-semibold">Dr. Meera Nair</div>
                      <small className="text-muted">Dermatology</small>
                    </td>
                    <td>05 Jul 2026</td>
                    <td>11:00 AM</td>
                    <td>
                      <StatusBadge status="Pending" />
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="fw-semibold">Dr. Rahul Das</div>
                      <small className="text-muted">Neurology</small>
                    </td>
                    <td>12 Jun 2026</td>
                    <td>2:00 PM</td>
                    <td>
                      <StatusBadge status="Completed" />
                    </td>
                  </tr>
                </tbody>
              </Table>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Quick actions</h5>
              <div className="d-grid gap-2">
                <Link to="/patient/book" className="btn btn-outline-primary text-start">
                  <i className="bi bi-calendar-plus me-2"></i>
                  Book an appointment
                </Link>
                <Link to="/patient/appointments" className="btn btn-outline-primary text-start">
                  <i className="bi bi-calendar-check me-2"></i>
                  My appointments
                </Link>
                <Link to="/patient/prescriptions" className="btn btn-outline-primary text-start">
                  <i className="bi bi-file-earmark-medical me-2"></i>
                  My prescriptions
                </Link>
                <Link to="/doctors" className="btn btn-outline-primary text-start">
                  <i className="bi bi-search me-2"></i>
                  Find a doctor
                </Link>
              </div>
            </div>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Latest prescription</h5>
              <div className="fw-semibold">Dr. Rahul Das</div>
              <small className="text-muted">12 Jun 2026</small>
              <p className="text-muted mt-2 mb-3">Paracetamol 500mg, Vitamin B12</p>
              <Link to="/patient/prescriptions" className="btn btn-sm btn-outline-secondary">
                <i className="bi bi-download me-2"></i>
                View prescriptions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PatientDashboard;