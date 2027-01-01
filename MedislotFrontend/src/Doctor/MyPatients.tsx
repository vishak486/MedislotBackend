import { Form, Table } from "react-bootstrap";
import { Link } from "react-router-dom";
import PageHeader from "../Components/PageHeader";
import Avatar from "../Components/Avatar";

function MyPatients() {
  return (
    <>
      <PageHeader
        title="My Patients"
        subtitle="Patients who have booked an appointment with you."
      />

      {/* Search */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="row">
            <div className="col-lg-5">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>
                <Form.Control placeholder="Search by patient name" />
              </div>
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
                <th>Total visits</th>
                <th>Last visit</th>
                <th className="text-end">History</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div className="d-flex align-items-center gap-3">
                    <Avatar name="Anita Thomas" size={40} />
                    <div className="fw-semibold">Anita Thomas</div>
                  </div>
                </td>
                <td>4</td>
                <td>28 Jun 2026</td>
                <td className="text-end">
                  <Link
                    to="/doctor/patients/1"
                    className="btn btn-outline-primary btn-sm"
                  >
                    <i className="bi bi-clock-history me-1"></i>
                    View history
                  </Link>
                </td>
              </tr>

              <tr>
                <td>
                  <div className="d-flex align-items-center gap-3">
                    <Avatar name="Rahul Das" size={40} />
                    <div className="fw-semibold">Rahul Das</div>
                  </div>
                </td>
                <td>2</td>
                <td>28 Jun 2026</td>
                <td className="text-end">
                  <Link
                    to="/doctor/patients/2"
                    className="btn btn-outline-primary btn-sm"
                  >
                    <i className="bi bi-clock-history me-1"></i>
                    View history
                  </Link>
                </td>
              </tr>

              <tr>
                <td>
                  <div className="d-flex align-items-center gap-3">
                    <Avatar name="Sneha Pillai" size={40} />
                    <div className="fw-semibold">Sneha Pillai</div>
                  </div>
                </td>
                <td>1</td>
                <td>27 Jun 2026</td>
                <td className="text-end">
                  <Link
                    to="/doctor/patients/3"
                    className="btn btn-outline-primary btn-sm"
                  >
                    <i className="bi bi-clock-history me-1"></i>
                    View history
                  </Link>
                </td>
              </tr>
            </tbody>
          </Table>
        </div>
      </div>
    </>
  );
}

export default MyPatients;