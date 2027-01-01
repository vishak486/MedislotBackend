import { Button, Dropdown, Form, Nav, Table } from "react-bootstrap";
import { Link } from "react-router-dom";
import PageHeader from "../Components/PageHeader";
import Avatar from "../Components/Avatar";
import StatusBadge from "../Components/StatusBadge";

function DoctorAppointments() {
  return (
    <>
      <PageHeader
        title="Appointments"
        subtitle="Confirm, complete or cancel your patients' appointments."
      />

      {/* Filters */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3 align-items-center">
            <div className="col-lg-3 col-md-6">
              <Form.Control type="date" />
            </div>
            <div className="col-lg-9">
              <Nav variant="pills" defaultActiveKey="all" className="gap-2">
                <Nav.Item>
                  <Nav.Link eventKey="all">All</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="pending">Pending</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="confirmed">Confirmed</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="completed">Completed</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="cancelled">Cancelled</Nav.Link>
                </Nav.Item>
              </Nav>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <Table hover className="align-middle mb-0">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* Pending */}
              <tr>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <Avatar name="Rahul Das" size={36} />
                    <span className="fw-semibold">Rahul Das</span>
                  </div>
                </td>
                <td>28 Jun 2026</td>
                <td>9:30 AM</td>
                <td>
                  <StatusBadge status="Pending" />
                </td>
                <td className="text-end">
                  <div className="d-inline-flex gap-2">
                    <Button variant="outline-primary" size="sm">
                      <i className="bi bi-check2 me-1"></i>
                      Confirm
                    </Button>
                    <Button variant="outline-danger" size="sm">
                      <i className="bi bi-x-circle me-1"></i>
                      Cancel
                    </Button>
                  </div>
                </td>
              </tr>

              {/* Confirmed */}
              <tr>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <Avatar name="Anita Thomas" size={36} />
                    <span className="fw-semibold">Anita Thomas</span>
                  </div>
                </td>
                <td>28 Jun 2026</td>
                <td>10:00 AM</td>
                <td>
                  <StatusBadge status="Confirmed" />
                </td>
                <td className="text-end">
                  <div className="d-inline-flex gap-2">
                    <Button variant="outline-success" size="sm">
                      <i className="bi bi-check2-all me-1"></i>
                      Complete
                    </Button>
                    <Dropdown align="end">
                      <Dropdown.Toggle variant="light" size="sm" id="appt-menu-1">
                        <i className="bi bi-three-dots-vertical"></i>
                      </Dropdown.Toggle>
                      <Dropdown.Menu>
                        <Dropdown.Item>
                          <i className="bi bi-person-x me-2"></i>
                          Mark as no-show
                        </Dropdown.Item>
                        <Dropdown.Item className="text-danger">
                          <i className="bi bi-x-circle me-2"></i>
                          Cancel
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                </td>
              </tr>

              {/* Completed */}
              <tr>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <Avatar name="Sneha Pillai" size={36} />
                    <span className="fw-semibold">Sneha Pillai</span>
                  </div>
                </td>
                <td>27 Jun 2026</td>
                <td>11:30 AM</td>
                <td>
                  <StatusBadge status="Completed" />
                </td>
                <td className="text-end">
                  <div className="d-inline-flex gap-2">
                    <Link
                      to="/doctor/prescription/1"
                      className="btn btn-outline-primary btn-sm"
                    >
                      <i className="bi bi-file-earmark-medical me-1"></i>
                      Prescription
                    </Link>
                    <Link
                      to="/doctor/patients/1"
                      className="btn btn-outline-secondary btn-sm"
                    >
                      <i className="bi bi-clock-history me-1"></i>
                      History
                    </Link>
                  </div>
                </td>
              </tr>

              {/* Cancelled */}
              <tr>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <Avatar name="Vishak Vijayan" size={36} />
                    <span className="fw-semibold">Vishak Vijayan</span>
                  </div>
                </td>
                <td>26 Jun 2026</td>
                <td>2:00 PM</td>
                <td>
                  <StatusBadge status="Cancelled" />
                </td>
                <td className="text-end">
                  <span className="text-muted small">No actions</span>
                </td>
              </tr>

              {/* No show */}
              <tr>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <Avatar name="Anita Thomas" size={36} />
                    <span className="fw-semibold">Anita Thomas</span>
                  </div>
                </td>
                <td>25 Jun 2026</td>
                <td>4:30 PM</td>
                <td>
                  <StatusBadge status="NoShow" />
                </td>
                <td className="text-end">
                  <span className="text-muted small">No actions</span>
                </td>
              </tr>
            </tbody>
          </Table>
        </div>
      </div>
    </>
  );
}

export default DoctorAppointments;