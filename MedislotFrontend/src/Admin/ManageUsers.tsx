import { Form, Nav, Table } from "react-bootstrap";
import PageHeader from "../Components/PageHeader";
import Avatar from "../Components/Avatar";

function ManageUsers() {
  return (
    <>
      <PageHeader
        title="Manage Users"
        subtitle="View all accounts and activate or deactivate them."
      />

      {/* Filters */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3 align-items-center">
            <div className="col-lg-5">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>
                <Form.Control placeholder="Search by name or email" />
              </div>
            </div>
            <div className="col-lg-3">
              <Form.Select>
                <option>All status</option>
                <option>Active</option>
                <option>Inactive</option>
              </Form.Select>
            </div>
            <div className="col-lg-4">
              <Nav variant="pills" defaultActiveKey="all" className="justify-content-lg-end">
                <Nav.Item>
                  <Nav.Link eventKey="all">All</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="doctors">Doctors</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="patients">Patients</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="admins">Admins</Nav.Link>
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
                <th>User</th>
                <th>Role</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Active</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div className="d-flex align-items-center gap-3">
                    <Avatar name="Admin User" />
                    <div>
                      <div className="fw-semibold">Admin User</div>
                      <small className="text-muted">admin@medislot.com</small>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="badge bg-dark">Admin</span>
                </td>
                <td>01 Jan 2026</td>
                <td>
                  <span className="badge bg-success">Active</span>
                </td>
                <td>
                  <Form.Check type="switch" defaultChecked />
                </td>
              </tr>

              <tr>
                <td>
                  <div className="d-flex align-items-center gap-3">
                    <Avatar name="Arjun Menon" />
                    <div>
                      <div className="fw-semibold">Dr. Arjun Menon</div>
                      <small className="text-muted">arjun.menon@medislot.com</small>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="badge bg-primary">Doctor</span>
                </td>
                <td>12 Jan 2026</td>
                <td>
                  <span className="badge bg-success">Active</span>
                </td>
                <td>
                  <Form.Check type="switch" defaultChecked />
                </td>
              </tr>

              <tr>
                <td>
                  <div className="d-flex align-items-center gap-3">
                    <Avatar name="Anita Thomas" />
                    <div>
                      <div className="fw-semibold">Anita Thomas</div>
                      <small className="text-muted">anita.thomas@gmail.com</small>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="badge bg-info text-dark">Patient</span>
                </td>
                <td>03 Feb 2026</td>
                <td>
                  <span className="badge bg-success">Active</span>
                </td>
                <td>
                  <Form.Check type="switch" defaultChecked />
                </td>
              </tr>

              <tr>
                <td>
                  <div className="d-flex align-items-center gap-3">
                    <Avatar name="Rahul Das" />
                    <div>
                      <div className="fw-semibold">Rahul Das</div>
                      <small className="text-muted">rahul.das@gmail.com</small>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="badge bg-info text-dark">Patient</span>
                </td>
                <td>18 Mar 2026</td>
                <td>
                  <span className="badge bg-secondary">Inactive</span>
                </td>
                <td>
                  <Form.Check type="switch" />
                </td>
              </tr>
            </tbody>
          </Table>
        </div>
      </div>
    </>
  );
}

export default ManageUsers;