import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import Avatar from "../Components/Avatar";
import PageBanner from "../Components/PageBanner";

const DoctorDetails = () => (
  <>
    <PageBanner crumb="Doctor profile" title="Dr. Arjun Menon" subtitle="Interventional Cardiologist · Cardiology" />
    <section className="section">
      <Container>
        <Row className="g-4">
          <Col lg={8}>
            {/* Profile card */}
            <div className="card-soft p-4 mb-4">
              <div className="d-flex flex-column flex-sm-row gap-4 align-items-center align-items-sm-start text-center text-sm-start">
                <Avatar name="Dr. Arjun Menon" size={120} />
                <div className="flex-grow-1">
                  <h3 className="mb-1">Dr. Arjun Menon</h3>
                  <p className="text-muted-ms mb-2">MD, DM (Cardiology)</p>
                  <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-sm-start">
                    <span className="status-badge status-confirmed">12 yrs experience</span>
                    <span className="status-badge status-completed">Accepting patients</span>
                  </div>
                </div>
              </div>
              <Row className="g-3 mt-3 text-center">
                <Col xs={4}>
                  <div className="p-3 rounded-4" style={{ background: "#f8fafc" }}>
                    <i className="bi bi-building text-primary fs-4 d-block" />
                    <strong className="d-block">Cardiology</strong>
                    <small className="text-muted-ms">Department</small>
                  </div>
                </Col>
                <Col xs={4}>
                  <div className="p-3 rounded-4" style={{ background: "#f8fafc" }}>
                    <i className="bi bi-award text-primary fs-4 d-block" />
                    <strong className="d-block">12 yrs</strong>
                    <small className="text-muted-ms">Experience</small>
                  </div>
                </Col>
                <Col xs={4}>
                  <div className="p-3 rounded-4" style={{ background: "#f8fafc" }}>
                    <i className="bi bi-cash-coin text-primary fs-4 d-block" />
                    <strong className="d-block">₹800</strong>
                    <small className="text-muted-ms">Fee</small>
                  </div>
                </Col>
              </Row>
            </div>

            {/* About */}
            <div className="card-soft p-4">
              <h5 className="mb-3">About the doctor</h5>
              <p className="text-muted-ms">
                Experienced cardiologist focused on preventive heart care, hypertension management and follow-up treatment.
              </p>
              <h6>Specialities</h6>
              <div className="d-flex flex-wrap gap-2">
                <span className="time-chip">Interventional Cardiologist</span>
                <span className="time-chip">Consultation</span>
                <span className="time-chip">Follow-up care</span>
                <span className="time-chip">Preventive health</span>
              </div>
            </div>
          </Col>

          {/* Booking card */}
          <Col lg={4}>
            <div className="card-soft p-4" style={{ position: "sticky", top: 90 }}>
              <h5 className="mb-3"><i className="bi bi-calendar-plus text-primary me-2" />Book appointment</h5>
              <div className="date-strip mb-3">
                <button type="button" className="date-chip active"><small>Mon</small><strong>06</strong></button>
                <button type="button" className="date-chip"><small>Tue</small><strong>07</strong></button>
                <button type="button" className="date-chip"><small>Wed</small><strong>08</strong></button>
                <button type="button" className="date-chip"><small>Thu</small><strong>09</strong></button>
                <button type="button" className="date-chip"><small>Fri</small><strong>10</strong></button>
              </div>
              <div className="slot-grid mb-4" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
                <button type="button" className="slot-btn">9:00 AM</button>
                <button type="button" className="slot-btn active">9:30 AM</button>
                <button type="button" className="slot-btn" disabled>10:00 AM</button>
                <button type="button" className="slot-btn">10:30 AM</button>
                <button type="button" className="slot-btn">11:00 AM</button>
                <button type="button" className="slot-btn" disabled>11:30 AM</button>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted-ms">Consultation fee</span>
                <strong>₹800</strong>
              </div>
              <Link to="/patient/book" className="btn btn-primary w-100 btn-lg">Continue to book</Link>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  </>
);

export default DoctorDetails;