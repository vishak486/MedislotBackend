import { Button, Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import PageHeader from "../Components/PageHeader";
import Avatar from "../Components/Avatar";
import StatusBadge from "../Components/StatusBadge";

function MyAppointments() {
  return (
    <>
      <PageHeader
        title="My Appointments"
        subtitle="View, reschedule or cancel your appointments."
        action={
          <Link to="/patient/book" className="btn btn-primary">
            <i className="bi bi-calendar-plus me-2"></i>
            Book Appointment
          </Link>
        }
      />

      {/* Tabs */}
      <Nav variant="pills" defaultActiveKey="upcoming" className="mb-4 gap-2">
        <Nav.Item>
          <Nav.Link eventKey="upcoming">Upcoming</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link eventKey="past">Past</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link eventKey="cancelled">Cancelled</Nav.Link>
        </Nav.Item>
      </Nav>

      {/* Appointment 1: Confirmed */}
      <div className="card border-0 shadow-sm mb-3">
        <div className="card-body">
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

            <div className="d-flex align-items-center gap-2">
              <StatusBadge status="Confirmed" />
              <Button variant="outline-primary" size="sm">
                <i className="bi bi-arrow-repeat me-1"></i>
                Reschedule
              </Button>
              <Button variant="outline-danger" size="sm">
                <i className="bi bi-x-circle me-1"></i>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Appointment 2: Pending */}
      <div className="card border-0 shadow-sm mb-3">
        <div className="card-body">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div className="d-flex align-items-center gap-3">
              <Avatar name="Meera Nair" size={56} />
              <div>
                <div className="fw-semibold">Dr. Meera Nair</div>
                <small className="text-muted">Dermatology</small>
                <div className="mt-1">
                  <i className="bi bi-calendar-event me-2"></i>
                  05 Jul 2026
                  <i className="bi bi-clock ms-3 me-2"></i>
                  11:00 AM
                </div>
              </div>
            </div>

            <div className="d-flex align-items-center gap-2">
              <StatusBadge status="Pending" />
              <Button variant="outline-primary" size="sm">
                <i className="bi bi-arrow-repeat me-1"></i>
                Reschedule
              </Button>
              <Button variant="outline-danger" size="sm">
                <i className="bi bi-x-circle me-1"></i>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Appointment 3: Too close to cancel */}
      <div className="card border-0 shadow-sm mb-3">
        <div className="card-body">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div className="d-flex align-items-center gap-3">
              <Avatar name="Rahul Das" size={56} />
              <div>
                <div className="fw-semibold">Dr. Rahul Das</div>
                <small className="text-muted">Neurology</small>
                <div className="mt-1">
                  <i className="bi bi-calendar-event me-2"></i>
                  28 Jun 2026
                  <i className="bi bi-clock ms-3 me-2"></i>
                  2:00 PM
                </div>
              </div>
            </div>

            <div className="d-flex align-items-center gap-2">
              <StatusBadge status="Confirmed" />
              <Button variant="outline-primary" size="sm" disabled>
                <i className="bi bi-arrow-repeat me-1"></i>
                Reschedule
              </Button>
              <Button variant="outline-danger" size="sm" disabled>
                <i className="bi bi-x-circle me-1"></i>
                Cancel
              </Button>
            </div>
          </div>
          <small className="text-muted d-block mt-3">
            Appointments can't be cancelled less than 2 hours before the start time.
          </small>
        </div>
      </div>
    </>
  );
}

export default MyAppointments;