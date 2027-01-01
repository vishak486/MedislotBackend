import { Link } from "react-router-dom";
import { Button, Table } from "react-bootstrap";
import PageHeader from "../Components/PageHeader";
import StatCard from "../Components/StatCard";
import StatusBadge from "../Components/StatusBadge";
import Avatar from "../Components/Avatar";

function DoctorDashboard() {
  return (
    <>
      <PageHeader
        title="Good morning"
        subtitle="Here is your schedule and appointment summary for today."
        action={
          <Link to="/doctor/appointments" className="btn btn-primary">
            <i className="bi bi-calendar2-check me-2"></i>
            View Appointments
          </Link>
        }
      />

      {/* Stats */}
      <div className="row g-4 mb-4">
        <div className="col-sm-6 col-xl-3">
          <StatCard icon="bi-calendar-day" label="Today" value="6" tone="teal" />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard icon="bi-hourglass-split" label="Pending" value="3" tone="amber" />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard icon="bi-check-circle" label="Completed" value="24" tone="green" />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard icon="bi-people" label="Patients" value="18" tone="violet" />
        </div>
      </div>

      <div className="row g-4">
        {/* Today's appointments */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0">Today's appointments</h5>
              <Link to="/doctor/appointments">View all</Link>
            </div>
            <div className="table-responsive">
              <Table hover className="align-middle mb-0">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th className="text-end">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <Avatar name="Anita Thomas" size={36} />
                        <span className="fw-semibold">Anita Thomas</span>
                      </div>
                    </td>
                    <td>9:00 AM</td>
                    <td>
                      <StatusBadge status="Confirmed" />
                    </td>
                    <td className="text-end">
                      <Button variant="outline-success" size="sm">
                        <i className="bi bi-check2 me-1"></i>
                        Complete
                      </Button>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <Avatar name="Rahul Das" size={36} />
                        <span className="fw-semibold">Rahul Das</span>
                      </div>
                    </td>
                    <td>9:30 AM</td>
                    <td>
                      <StatusBadge status="Pending" />
                    </td>
                    <td className="text-end">
                      <Button variant="outline-primary" size="sm">
                        <i className="bi bi-check2 me-1"></i>
                        Confirm
                      </Button>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <Avatar name="Sneha Pillai" size={36} />
                        <span className="fw-semibold">Sneha Pillai</span>
                      </div>
                    </td>
                    <td>10:00 AM</td>
                    <td>
                      <StatusBadge status="Completed" />
                    </td>
                    <td className="text-end">
                      <Link to="/doctor/appointments" className="btn btn-outline-secondary btn-sm">
                        <i className="bi bi-file-earmark-medical me-1"></i>
                        Prescription
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </Table>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Quick actions</h5>
              <div className="d-grid gap-2">
                <Link to="/doctor/appointments" className="btn btn-outline-primary text-start">
                  <i className="bi bi-calendar2-check me-2"></i>
                  Appointments
                </Link>
                <Link to="/doctor/availability" className="btn btn-outline-primary text-start">
                  <i className="bi bi-clock me-2"></i>
                  Set availability
                </Link>
                <Link to="/doctor/leaves" className="btn btn-outline-primary text-start">
                  <i className="bi bi-calendar-x me-2"></i>
                  Add a leave
                </Link>
                <Link to="/doctor/patients" className="btn btn-outline-primary text-start">
                  <i className="bi bi-people me-2"></i>
                  My patients
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default DoctorDashboard;