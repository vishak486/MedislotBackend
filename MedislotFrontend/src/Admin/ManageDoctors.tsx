import { Button, Form, Table } from "react-bootstrap";
import PageHeader from "../Components/PageHeader";
import Avatar from "../Components/Avatar";

function ManageDoctors() {
  return (
    <>
      <PageHeader
        title="Manage Doctors"
        subtitle="Add doctors, update their details and activate or deactivate accounts."
        action={
          <Button variant="primary">
            <i className="bi bi-plus-lg me-2"></i>
            Add Doctor
          </Button>
        }
      />

      {/* Filters */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-8">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>
                <Form.Control placeholder="Search by name or email" />
              </div>
            </div>
            <div className="col-md-4">
              <Form.Select>
                <option>All departments</option>
                <option>Cardiology</option>
                <option>Dermatology</option>
                <option>Neurology</option>
              </Form.Select>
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
                <th>Doctor</th>
                <th>Department</th>
                <th>Experience</th>
                <th>Fee</th>
                <th>Phone</th>
                <th>Active</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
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
                <td>Cardiology</td>
                <td>12 years</td>
                <td>₹800</td>
                <td>+91 98765 43210</td>
                <td>
                  <Form.Check type="switch" defaultChecked />
                </td>
                <td className="text-end">
                  <Button variant="outline-primary" size="sm">
                    <i className="bi bi-pencil me-1"></i>
                    Edit
                  </Button>
                </td>
              </tr>

              <tr>
                <td>
                  <div className="d-flex align-items-center gap-3">
                    <Avatar name="Meera Nair" />
                    <div>
                      <div className="fw-semibold">Dr. Meera Nair</div>
                      <small className="text-muted">meera.nair@medislot.com</small>
                    </div>
                  </div>
                </td>
                <td>Dermatology</td>
                <td>8 years</td>
                <td>₹600</td>
                <td>+91 98765 11122</td>
                <td>
                  <Form.Check type="switch" defaultChecked />
                </td>
                <td className="text-end">
                  <Button variant="outline-primary" size="sm">
                    <i className="bi bi-pencil me-1"></i>
                    Edit
                  </Button>
                </td>
              </tr>

              <tr>
                <td>
                  <div className="d-flex align-items-center gap-3">
                    <Avatar name="Rahul Das" />
                    <div>
                      <div className="fw-semibold">Dr. Rahul Das</div>
                      <small className="text-muted">rahul.das@medislot.com</small>
                    </div>
                  </div>
                </td>
                <td>Neurology</td>
                <td>15 years</td>
                <td>₹1000</td>
                <td>+91 98450 22334</td>
                <td>
                  <Form.Check type="switch" />
                </td>
                <td className="text-end">
                  <Button variant="outline-primary" size="sm">
                    <i className="bi bi-pencil me-1"></i>
                    Edit
                  </Button>
                </td>
              </tr>
            </tbody>
          </Table>
        </div>
      </div>
    </>
  );
}

export default ManageDoctors;