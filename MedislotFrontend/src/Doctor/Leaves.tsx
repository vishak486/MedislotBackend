import { Button, Form } from "react-bootstrap";
import PageHeader from "../Components/PageHeader";

function Leaves() {
  return (
    <>
      <PageHeader
        title="Leaves"
        subtitle="Mark the days you are not available. Patients can't book on these days."
      />

      <div className="row g-4">
        {/* Add leave */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Add a leave</h5>
              <Form>
                <Form.Group className="mb-3" controlId="leaveDate">
                  <Form.Label>Date</Form.Label>
                  <Form.Control type="date" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="leaveReason">
                  <Form.Label>Reason (optional)</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Reason for the leave"
                  />
                </Form.Group>

                <div className="d-grid">
                  <Button variant="primary">
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Leave
                  </Button>
                </div>
              </Form>
            </div>
          </div>
        </div>

        {/* Leave list */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Your leaves</h5>

              <div className="d-flex justify-content-between align-items-center py-3 border-bottom">
                <div className="d-flex align-items-center gap-3">
                  <div className="icon-box">
                    <i className="bi bi-calendar-x"></i>
                  </div>
                  <div>
                    <div className="fw-semibold">04 Jan 2027</div>
                    <small className="text-muted">Personal leave</small>
                  </div>
                </div>
                <Button variant="outline-danger" size="sm">
                  <i className="bi bi-trash me-1"></i>
                  Remove
                </Button>
              </div>

              <div className="d-flex justify-content-between align-items-center py-3 border-bottom">
                <div className="d-flex align-items-center gap-3">
                  <div className="icon-box">
                    <i className="bi bi-calendar-x"></i>
                  </div>
                  <div>
                    <div className="fw-semibold">15 Jan 2027</div>
                    <small className="text-muted">Medical conference</small>
                  </div>
                </div>
                <Button variant="outline-danger" size="sm">
                  <i className="bi bi-trash me-1"></i>
                  Remove
                </Button>
              </div>

              <div className="d-flex justify-content-between align-items-center py-3">
                <div className="d-flex align-items-center gap-3">
                  <div className="icon-box">
                    <i className="bi bi-calendar-x"></i>
                  </div>
                  <div>
                    <div className="fw-semibold">26 Jan 2027</div>
                    <small className="text-muted">Public holiday</small>
                  </div>
                </div>
                <Button variant="outline-danger" size="sm">
                  <i className="bi bi-trash me-1"></i>
                  Remove
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Leaves;