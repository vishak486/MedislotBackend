import { Link } from "react-router-dom";
import { Button, Form } from "react-bootstrap";
import PageHeader from "../Components/PageHeader";
import Avatar from "../Components/Avatar";

function WritePrescription() {
  return (
    <>
      <PageHeader
        title="Write Prescription"
        subtitle="Add the diagnosis and medicines for this appointment."
        action={
          <Link to="/doctor/appointments" className="btn btn-outline-secondary">
            <i className="bi bi-arrow-left me-2"></i>
            Back to appointments
          </Link>
        }
      />

      <div className="row g-4">
        {/* Appointment summary */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Appointment</h5>
              <div className="d-flex align-items-center gap-3 mb-3">
                <Avatar name="Anita Thomas" size={56} />
                <div>
                  <div className="fw-semibold">Anita Thomas</div>
                  <small className="text-muted">Patient</small>
                </div>
              </div>

              <ul className="list-unstyled mb-0">
                <li className="d-flex justify-content-between py-2 border-top">
                  <span className="text-muted">Date</span>
                  <span className="fw-semibold">28 Jun 2026</span>
                </li>
                <li className="d-flex justify-content-between py-2 border-top">
                  <span className="text-muted">Time</span>
                  <span className="fw-semibold">9:30 AM</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <Form>
                <Form.Group className="mb-4" controlId="diagnosis">
                  <Form.Label className="fw-semibold">Diagnosis</Form.Label>
                  <Form.Control type="text" placeholder="Enter the diagnosis" />
                </Form.Group>

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold mb-0">Medicines</h5>
                  <Button variant="outline-primary" size="sm">
                    <i className="bi bi-plus-lg me-1"></i>
                    Add medicine
                  </Button>
                </div>

                {/* Medicine row 1 */}
                <div className="border rounded p-3 mb-3">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <Form.Group controlId="medicineName1">
                        <Form.Label>Medicine name</Form.Label>
                        <Form.Control type="text" placeholder="e.g. Paracetamol 500mg" />
                      </Form.Group>
                    </div>
                    <div className="col-md-6">
                      <Form.Group controlId="medicineDosage1">
                        <Form.Label>Dosage</Form.Label>
                        <Form.Control type="text" placeholder="e.g. Twice a day" />
                      </Form.Group>
                    </div>
                    <div className="col-md-5">
                      <Form.Group controlId="medicineDuration1">
                        <Form.Label>Duration</Form.Label>
                        <Form.Control type="text" placeholder="e.g. 5 days" />
                      </Form.Group>
                    </div>
                    <div className="col-md-5">
                      <Form.Group controlId="medicineInstructions1">
                        <Form.Label>Instructions</Form.Label>
                        <Form.Control type="text" placeholder="e.g. After food" />
                      </Form.Group>
                    </div>
                    <div className="col-md-2 d-flex align-items-end">
                      <Button variant="outline-danger" className="w-100">
                        <i className="bi bi-trash"></i>
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Medicine row 2 */}
                <div className="border rounded p-3 mb-4">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <Form.Group controlId="medicineName2">
                        <Form.Label>Medicine name</Form.Label>
                        <Form.Control type="text" placeholder="e.g. Vitamin B12" />
                      </Form.Group>
                    </div>
                    <div className="col-md-6">
                      <Form.Group controlId="medicineDosage2">
                        <Form.Label>Dosage</Form.Label>
                        <Form.Control type="text" placeholder="e.g. Once a day" />
                      </Form.Group>
                    </div>
                    <div className="col-md-5">
                      <Form.Group controlId="medicineDuration2">
                        <Form.Label>Duration</Form.Label>
                        <Form.Control type="text" placeholder="e.g. 30 days" />
                      </Form.Group>
                    </div>
                    <div className="col-md-5">
                      <Form.Group controlId="medicineInstructions2">
                        <Form.Label>Instructions</Form.Label>
                        <Form.Control type="text" placeholder="e.g. After breakfast" />
                      </Form.Group>
                    </div>
                    <div className="col-md-2 d-flex align-items-end">
                      <Button variant="outline-danger" className="w-100">
                        <i className="bi bi-trash"></i>
                      </Button>
                    </div>
                  </div>
                </div>

                <Form.Group className="mb-4" controlId="notes">
                  <Form.Label className="fw-semibold">Notes</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Additional advice for the patient"
                  />
                </Form.Group>

                <div className="d-flex gap-2">
                  <Button variant="primary">
                    <i className="bi bi-check2-circle me-2"></i>
                    Save Prescription
                  </Button>
                  <Link to="/doctor/appointments" className="btn btn-outline-secondary">
                    Cancel
                  </Link>
                </div>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default WritePrescription;