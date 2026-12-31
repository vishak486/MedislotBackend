import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import PageBanner from "../Components/PageBanner";

const About = () => (
  <>
    <PageBanner crumb="About" title="About MediSlot" subtitle="We are building the easiest way to connect patients with the right doctor at the right time." />

    {/* Mission */}
    <section className="section">
      <Container>
        <Row className="align-items-center g-5">
          <Col lg={6}>
            <div className="hero-photo" style={{ aspectRatio: "4/3" }}>
              <i className="bi bi-hospital" style={{ position: "relative", fontSize: "9rem", color: "rgba(255,255,255,0.9)", marginBottom: "2rem" }} />
            </div>
          </Col>
          <Col lg={6}>
            <span className="eyebrow mb-3">Our mission</span>
            <h2 className="mb-3">Making healthcare accessible, organised and stress-free</h2>
            <p className="text-muted-ms">
              MediSlot is a clinic management platform where patients book appointments, doctors manage schedules and prescriptions, and admins oversee the entire clinic, all from one place.
            </p>
            <ul className="list-unstyled mb-4">
              <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2" />Real-time slot availability</li>
              <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2" />Role-based secure access</li>
              <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2" />Automated email reminders</li>
              <li className="mb-2"><i className="bi bi-check-circle-fill text-primary me-2" />Digital prescriptions in PDF</li>
            </ul>
            <Link to="/contact" className="btn btn-primary">Talk to us</Link>
          </Col>
        </Row>
      </Container>
    </section>

    {/* Values */}
    <section className="section section-alt">
      <Container>
        <div className="text-center mb-5">
          <span className="eyebrow mb-2">Our values</span>
          <h2>What we stand for</h2>
        </div>
        <Row className="g-4">
          <Col sm={6} lg={3}>
            <div className="card-soft p-4 h-100 hover-lift text-center">
              <span className="icon-box icon-box-lg mb-3 tone-rose"><i className="bi bi-heart" /></span>
              <h5 className="fs-6">Patient first</h5>
              <p className="text-muted-ms small mb-0">Every decision starts with what is best for the patient experience.</p>
            </div>
          </Col>
          <Col sm={6} lg={3}>
            <div className="card-soft p-4 h-100 hover-lift text-center">
              <span className="icon-box icon-box-lg mb-3"><i className="bi bi-shield-lock" /></span>
              <h5 className="fs-6">Privacy &amp; trust</h5>
              <p className="text-muted-ms small mb-0">Your health data is protected and only visible to you and your doctor.</p>
            </div>
          </Col>
          <Col sm={6} lg={3}>
            <div className="card-soft p-4 h-100 hover-lift text-center">
              <span className="icon-box icon-box-lg mb-3 tone-amber"><i className="bi bi-lightning-charge" /></span>
              <h5 className="fs-6">Speed &amp; simplicity</h5>
              <p className="text-muted-ms small mb-0">No phone queues. No paperwork. Just fast, simple booking.</p>
            </div>
          </Col>
          <Col sm={6} lg={3}>
            <div className="card-soft p-4 h-100 hover-lift text-center">
              <span className="icon-box icon-box-lg mb-3 tone-violet"><i className="bi bi-people" /></span>
              <h5 className="fs-6">Collaboration</h5>
              <p className="text-muted-ms small mb-0">Admins, doctors and patients work together in one connected platform.</p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>

    {/* Roles */}
    <section className="section">
      <Container>
        <div className="text-center mb-5">
          <span className="eyebrow mb-2">One platform</span>
          <h2>Built for patients, doctors and admins</h2>
        </div>
        <Row className="g-4">
          <Col md={4}>
            <div className="card-soft p-4 h-100 text-center hover-lift">
              <span className="icon-box icon-box-lg mb-3"><i className="bi bi-person" /></span>
              <h5>For patients</h5>
              <p className="text-muted-ms mb-0">Search doctors, book slots, track visits and download prescriptions.</p>
            </div>
          </Col>
          <Col md={4}>
            <div className="card-soft p-4 h-100 text-center hover-lift">
              <span className="icon-box icon-box-lg mb-3 tone-blue"><i className="bi bi-heart-pulse" /></span>
              <h5>For doctors</h5>
              <p className="text-muted-ms mb-0">Manage availability and leaves, confirm visits and write prescriptions.</p>
            </div>
          </Col>
          <Col md={4}>
            <div className="card-soft p-4 h-100 text-center hover-lift">
              <span className="icon-box icon-box-lg mb-3 tone-violet"><i className="bi bi-shield-lock" /></span>
              <h5>For admins</h5>
              <p className="text-muted-ms mb-0">Manage doctors, departments and users, and monitor every appointment.</p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  </>
);

export default About;