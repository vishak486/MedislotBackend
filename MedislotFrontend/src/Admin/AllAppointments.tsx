import { Button, Form, Pagination, Table } from "react-bootstrap";
import PageHeader from "../Components/PageHeader";
import Avatar from "../Components/Avatar";
import StatusBadge from "../Components/StatusBadge";

function AllAppointments() {
  return (
    <>
      <PageHeader
        title="All Appointments"
        subtitle="View and filter every appointment in the clinic."
        action={
          <Button variant="outline-primary">
            <i className="bi bi-download me-2"></i>
            Export CSV
          </Button>
        }
      />

      {/* Filters */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-lg-3 col-md-6">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>
                <Form.Control placeholder="Patient or doctor" />
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <Form.Select>
                <option>All departments</option>
                <option>Cardiology</option>
                <option>Dermatology</option>
                <option>Neurology</option>
              </Form.Select>
            </div>
            <div className="col-lg-3 col-md-6">
              <Form.Select>
                <option>All status</option>
                <option>Pending</option>
                <option>Confirmed</option>
                <option>Completed</option>
                <option>Cancelled</option>
                <option>No Show</option>
              </Form.Select>
            </div>
            <div className="col-lg-3 col-md-6">
              <Form.Control type="date" />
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
                <th>Doctor</th>
                <th>Department</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <Avatar name="Anita Thomas" size={32} />
                    <span className="fw-semibold">Anita Thomas</span>
                  </div>
                </td>
                <td>Dr. Arjun Menon</td>
                <td>Cardiology</td>
                <td>28 Jun 2026</td>
                <td>9:30 AM</td>
                <td>
                  <StatusBadge status="Pending" />
                </td>
              </tr>

              <tr>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <Avatar name="Rahul Das" size={32} />
                    <span className="fw-semibold">Rahul Das</span>
                  </div>
                </td>
                <td>Dr. Meera Nair</td>
                <td>Dermatology</td>
                <td>28 Jun 2026</td>
                <td>10:00 AM</td>
                <td>
                  <StatusBadge status="Confirmed" />
                </td>
              </tr>

              <tr>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <Avatar name="Sneha Pillai" size={32} />
                    <span className="fw-semibold">Sneha Pillai</span>
                  </div>
                </td>
                <td>Dr. Arjun Menon</td>
                <td>Cardiology</td>
                <td>27 Jun 2026</td>
                <td>11:30 AM</td>
                <td>
                  <StatusBadge status="Completed" />
                </td>
              </tr>

              <tr>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <Avatar name="Vishak Vijayan" size={32} />
                    <span className="fw-semibold">Vishak Vijayan</span>
                  </div>
                </td>
                <td>Dr. Rahul Das</td>
                <td>Neurology</td>
                <td>26 Jun 2026</td>
                <td>2:00 PM</td>
                <td>
                  <StatusBadge status="Cancelled" />
                </td>
              </tr>

              <tr>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <Avatar name="Anita Thomas" size={32} />
                    <span className="fw-semibold">Anita Thomas</span>
                  </div>
                </td>
                <td>Dr. Meera Nair</td>
                <td>Dermatology</td>
                <td>25 Jun 2026</td>
                <td>4:30 PM</td>
                <td>
                  <StatusBadge status="NoShow" />
                </td>
              </tr>
            </tbody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="card-footer bg-white d-flex flex-wrap justify-content-between align-items-center gap-2">
          <small className="text-muted">Showing 1 to 5 of 5 appointments</small>
          <Pagination className="mb-0" size="sm">
            <Pagination.Prev disabled />
            <Pagination.Item active>{1}</Pagination.Item>
            <Pagination.Next disabled />
          </Pagination>
        </div>
      </div>
    </>
  );
}

export default AllAppointments;