import { Col, ProgressBar, Row, Table } from "react-bootstrap";
import { Link } from "react-router-dom";
import Avatar from "../Components/Avatar";
import PageHeader from "../Components/PageHeader";
import StatCard from "../Components/StatCard";
import StatusBadge from "../Components/StatusBadge";

const AdminDashboard = () => (
  <>
    <PageHeader title="Admin dashboard" subtitle="Clinic activity at a glance." />

    {/* Stats */}
    <Row className="g-3 mb-4">
      <Col xs={6} xl={3}><StatCard icon="bi-person-badge" label="Doctors" value={12} tone="teal" /></Col>
      <Col xs={6} xl={3}><StatCard icon="bi-people" label="Patients" value={248} tone="blue" /></Col>
      <Col xs={6} xl={3}><StatCard icon="bi-calendar-check" label="Appointments" value={530} tone="violet" /></Col>
      <Col xs={6} xl={3}><StatCard icon="bi-hourglass-split" label="Pending" value={18} tone="amber" /></Col>
    </Row>

    <Row className="g-4 mb-4">
      {/* Status breakdown */}
      <Col xl={5}>
        <div className="card-soft panel h-100">
          <h5 className="panel-title mb-4">Status breakdown</h5>
          <div className="mb-3">
            <div className="d-flex justify-content-between small mb-1"><span className="fw-semibold">Completed</span><span className="text-muted-ms">62%</span></div>
            <ProgressBar now={62} variant="success" style={{ height: 9, borderRadius: 99 }} />
          </div>
          <div className="mb-3">
            <div className="d-flex justify-content-between small mb-1"><span className="fw-semibold">Confirmed</span><span className="text-muted-ms">18%</span></div>
            <ProgressBar now={18} variant="info" style={{ height: 9, borderRadius: 99 }} />
          </div>
          <div className="mb-3">
            <div className="d-flex justify-content-between small mb-1"><span className="fw-semibold">Pending</span><span className="text-muted-ms">12%</span></div>
            <ProgressBar now={12} variant="warning" style={{ height: 9, borderRadius: 99 }} />
          </div>
          <div>
            <div className="d-flex justify-content-between small mb-1"><span className="fw-semibold">Cancelled</span><span className="text-muted-ms">8%</span></div>
            <ProgressBar now={8} variant="danger" style={{ height: 9, borderRadius: 99 }} />
          </div>
        </div>
      </Col>

      {/* Quick actions */}
      <Col xl={7}>
        <div className="card-soft panel h-100">
          <h5 className="panel-title mb-3">Quick actions</h5>
          <Row className="g-3">
            <Col xs={6} md={3}>
              <Link to="/admin/doctors" className="d-block text-center p-3 rounded-4 hover-lift" style={{ background: "#f8fafc", color: "var(--ms-navy)" }}>
                <span className="icon-box mb-2"><i className="bi bi-person-plus" /></span>
                <div className="small fw-semibold">Add doctor</div>
              </Link>
            </Col>
            <Col xs={6} md={3}>
              <Link to="/admin/departments" className="d-block text-center p-3 rounded-4 hover-lift" style={{ background: "#f8fafc", color: "var(--ms-navy)" }}>
                <span className="icon-box tone-blue mb-2"><i className="bi bi-building" /></span>
                <div className="small fw-semibold">Departments</div>
              </Link>
            </Col>
            <Col xs={6} md={3}>
              <Link to="/admin/users" className="d-block text-center p-3 rounded-4 hover-lift" style={{ background: "#f8fafc", color: "var(--ms-navy)" }}>
                <span className="icon-box tone-violet mb-2"><i className="bi bi-people" /></span>
                <div className="small fw-semibold">Users</div>
              </Link>
            </Col>
            <Col xs={6} md={3}>
              <Link to="/admin/appointments" className="d-block text-center p-3 rounded-4 hover-lift" style={{ background: "#f8fafc", color: "var(--ms-navy)" }}>
                <span className="icon-box tone-amber mb-2"><i className="bi bi-calendar2-check" /></span>
                <div className="small fw-semibold">Appointments</div>
              </Link>
            </Col>
          </Row>
        </div>
      </Col>
    </Row>

    {/* Recent appointments */}
    <div className="card-soft overflow-hidden">
      <div className="panel pb-2 d-flex justify-content-between align-items-center">
        <h5 className="panel-title mb-0">Recent appointments</h5>
        <Link to="/admin/appointments" className="small fw-semibold">View all</Link>
      </div>
      <Table responsive className="table-modern">
        <thead>
          <tr><th>Patient</th><th>Doctor</th><th>Date &amp; Time</th><th>Status</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><div className="d-flex align-items-center gap-2"><Avatar name="Test Patient" size={34} /><strong>Test Patient</strong></div></td>
            <td>Dr. Arjun Menon</td>
            <td className="text-nowrap"><strong>6 Jul 2026</strong><small className="d-block text-muted-ms">9:30 AM</small></td>
            <td><StatusBadge status="Confirmed" /></td>
          </tr>
          <tr>
            <td><div className="d-flex align-items-center gap-2"><Avatar name="Maria Garcia" size={34} /><strong>Maria Garcia</strong></div></td>
            <td>Dr. Meera Nair</td>
            <td className="text-nowrap"><strong>6 Jul 2026</strong><small className="d-block text-muted-ms">10:00 AM</small></td>
            <td><StatusBadge status="Pending" /></td>
          </tr>
          <tr>
            <td><div className="d-flex align-items-center gap-2"><Avatar name="Liam Johnson" size={34} /><strong>Liam Johnson</strong></div></td>
            <td>Dr. Rahul Verma</td>
            <td className="text-nowrap"><strong>2 Jul 2026</strong><small className="d-block text-muted-ms">11:30 AM</small></td>
            <td><StatusBadge status="Completed" /></td>
          </tr>
          <tr>
            <td><div className="d-flex align-items-center gap-2"><Avatar name="Olivia Brown" size={34} /><strong>Olivia Brown</strong></div></td>
            <td>Dr. Anita Das</td>
            <td className="text-nowrap"><strong>1 Jul 2026</strong><small className="d-block text-muted-ms">4:00 PM</small></td>
            <td><StatusBadge status="Cancelled" /></td>
          </tr>
        </tbody>
      </Table>
    </div>
  </>
);

export default AdminDashboard;