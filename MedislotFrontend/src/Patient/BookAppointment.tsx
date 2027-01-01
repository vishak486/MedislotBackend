import { Button, Form } from "react-bootstrap";
import PageHeader from "../Components/PageHeader";
import Avatar from "../Components/Avatar";

function BookAppointment() {
  return (
    <>
      <PageHeader
        title="Book Appointment"
        subtitle="Choose a doctor, pick a date and time, then confirm."
      />

      <div className="row g-4">
        <div className="col-lg-8">
          {/* Step 1: Doctor */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body">
              <h5 className="fw-bold mb-3">
                <span className="badge bg-primary rounded-circle me-2">1</span>
                Select a doctor
              </h5>

              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <Form.Select>
                    <option>All departments</option>
                    <option>Cardiology</option>
                    <option>Dermatology</option>
                    <option>Neurology</option>
                  </Form.Select>
                </div>
                <div className="col-md-6">
                  <div className="input-group">
                    <span className="input-group-text bg-white">
                      <i className="bi bi-search"></i>
                    </span>
                    <Form.Control placeholder="Search doctor" />
                  </div>
                </div>
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <div className="border border-primary rounded p-3 d-flex align-items-center gap-3">
                    <Avatar name="Arjun Menon" size={48} />
                    <div className="flex-grow-1">
                      <div className="fw-semibold">Dr. Arjun Menon</div>
                      <small className="text-muted">Cardiology · 12 years</small>
                    </div>
                    <div className="text-end">
                      <div className="fw-semibold">₹800</div>
                      <i className="bi bi-check-circle-fill text-primary"></i>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="border rounded p-3 d-flex align-items-center gap-3">
                    <Avatar name="Meera Nair" size={48} />
                    <div className="flex-grow-1">
                      <div className="fw-semibold">Dr. Meera Nair</div>
                      <small className="text-muted">Dermatology · 8 years</small>
                    </div>
                    <div className="text-end">
                      <div className="fw-semibold">₹600</div>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="border rounded p-3 d-flex align-items-center gap-3">
                    <Avatar name="Rahul Das" size={48} />
                    <div className="flex-grow-1">
                      <div className="fw-semibold">Dr. Rahul Das</div>
                      <small className="text-muted">Neurology · 15 years</small>
                    </div>
                    <div className="text-end">
                      <div className="fw-semibold">₹1000</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2: Date and time */}
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">
                <span className="badge bg-primary rounded-circle me-2">2</span>
                Select date and time
              </h5>

              <div className="fw-semibold mb-2">Date</div>
              <div className="d-flex flex-wrap gap-2 mb-4">
                <Button variant="primary" className="text-center">
                  <div className="small">Mon</div>
                  <div className="fw-bold">28</div>
                  <div className="small">Jun</div>
                </Button>
                <Button variant="outline-primary" className="text-center">
                  <div className="small">Tue</div>
                  <div className="fw-bold">29</div>
                  <div className="small">Jun</div>
                </Button>
                <Button variant="outline-primary" className="text-center">
                  <div className="small">Wed</div>
                  <div className="fw-bold">30</div>
                  <div className="small">Jun</div>
                </Button>
                <Button variant="outline-primary" className="text-center">
                  <div className="small">Thu</div>
                  <div className="fw-bold">01</div>
                  <div className="small">Jul</div>
                </Button>
                <Button variant="outline-primary" className="text-center">
                  <div className="small">Fri</div>
                  <div className="fw-bold">02</div>
                  <div className="small">Jul</div>
                </Button>
                <Button variant="outline-primary" className="text-center">
                  <div className="small">Sat</div>
                  <div className="fw-bold">03</div>
                  <div className="small">Jul</div>
                </Button>
                <Button variant="outline-primary" className="text-center">
                  <div className="small">Sun</div>
                  <div className="fw-bold">04</div>
                  <div className="small">Jul</div>
                </Button>
              </div>

              <div className="fw-semibold mb-2">Available time slots</div>
              <div className="d-flex flex-wrap gap-2">
                <Button variant="outline-primary" size="sm">9:00 AM</Button>
                <Button variant="primary" size="sm">9:30 AM</Button>
                <Button variant="outline-primary" size="sm">10:00 AM</Button>
                <Button variant="outline-primary" size="sm">10:30 AM</Button>
                <Button variant="outline-primary" size="sm">11:00 AM</Button>
                <Button variant="outline-primary" size="sm">11:30 AM</Button>
                <Button variant="outline-primary" size="sm">12:00 PM</Button>
                <Button variant="outline-primary" size="sm">12:30 PM</Button>
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">
                <span className="badge bg-primary rounded-circle me-2">3</span>
                Confirm booking
              </h5>

              <div className="d-flex align-items-center gap-3 mb-3">
                <Avatar name="Arjun Menon" size={48} />
                <div>
                  <div className="fw-semibold">Dr. Arjun Menon</div>
                  <small className="text-muted">Cardiology</small>
                </div>
              </div>

              <ul className="list-unstyled mb-3">
                <li className="d-flex justify-content-between py-2 border-bottom">
                  <span className="text-muted">Date</span>
                  <span className="fw-semibold">28 Jun 2026</span>
                </li>
                <li className="d-flex justify-content-between py-2 border-bottom">
                  <span className="text-muted">Time</span>
                  <span className="fw-semibold">9:30 AM</span>
                </li>
                <li className="d-flex justify-content-between py-2">
                  <span className="text-muted">Consultation fee</span>
                  <span className="fw-semibold">₹800</span>
                </li>
              </ul>

              <div className="d-grid">
                <Button variant="primary">
                  <i className="bi bi-check2-circle me-2"></i>
                  Confirm Appointment
                </Button>
              </div>

              <small className="text-muted d-block mt-3">
                You can cancel up to 2 hours before the appointment start time.
              </small>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default BookAppointment;