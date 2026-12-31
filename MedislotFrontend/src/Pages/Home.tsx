import { Col, Container, Form, Row } from "react-bootstrap";
import { Link } from "react-router-dom";

const Home = () => (
  <>
    {/* Hero */}
    <section className="hero">
      <Container>
        <Row className="align-items-center g-5">
          <Col lg={6}>
            <span className="eyebrow mb-3"><i className="bi bi-patch-check-fill me-1" />Clinic appointments made simple</span>
            <h1 className="mb-3">
              Book your doctor <span className="text-gradient">in minutes,</span> not days.
            </h1>
            <p className="hero-lead mb-4">
              MediSlot shows real-time availability and keeps you on track with smart reminders.
            </p>
            <form className="hero-search">
              <Row className="g-2 align-items-center">
                <Col md={5}>
                  <Form.Select aria-label="Department">
                    <option>All departments</option>
                    <option>Cardiology</option>
                    <option>Neurology</option>
                    <option>Orthopedics</option>
                  </Form.Select>
                </Col>
                <Col md={4}>
                  <Form.Control placeholder="Doctor name…" aria-label="Doctor name" />
                </Col>
                <Col md={3} className="d-grid">
                  <Link to="/doctors" className="btn btn-primary"><i className="bi bi-search me-1" />Search</Link>
                </Col>
              </Row>
            </form>
          </Col>
          <Col lg={6}>
            <div className="hero-visual">
              <div className="hero-photo"><i className="bi bi-heart-pulse-fill" /></div>
              <div className="hero-float f1">
                <span className="icon-box tone-green"><i className="bi bi-calendar-check" /></span>
                <div><strong className="d-block">Appointment confirmed</strong><small className="text-muted-ms">Instant confirmation</small></div>
              </div>
              <div className="hero-float f2">
                <span className="icon-box tone-amber"><i className="bi bi-bell" /></span>
                <div><strong className="d-block">Reminder sent</strong><small className="text-muted-ms">1 hour before visit</small></div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>

    {/* Highlights */}
    <Container className="stat-strip">
      <div className="card-soft shadow-ms p-3 p-md-4">
        <Row className="g-3 text-center text-md-start">
          <Col xs={6} lg={3}>
            <div className="d-flex flex-column flex-md-row align-items-center gap-3">
              <span className="icon-box icon-box-lg"><i className="bi bi-calendar-check" /></span>
              <div>
                <div className="fs-3 fw-800" style={{ color: "var(--ms-navy)" }}>24/7</div>
                <div className="text-muted-ms small">Online booking</div>
              </div>
            </div>
          </Col>
          <Col xs={6} lg={3}>
            <div className="d-flex flex-column flex-md-row align-items-center gap-3">
              <span className="icon-box icon-box-lg tone-amber"><i className="bi bi-bell" /></span>
              <div>
                <div className="fs-3 fw-800" style={{ color: "var(--ms-navy)" }}>2</div>
                <div className="text-muted-ms small">Email reminders per visit</div>
              </div>
            </div>
          </Col>
          <Col xs={6} lg={3}>
            <div className="d-flex flex-column flex-md-row align-items-center gap-3">
              <span className="icon-box icon-box-lg tone-blue"><i className="bi bi-file-earmark-medical" /></span>
              <div>
                <div className="fs-3 fw-800" style={{ color: "var(--ms-navy)" }}>PDF</div>
                <div className="text-muted-ms small">Digital prescriptions</div>
              </div>
            </div>
          </Col>
          <Col xs={6} lg={3}>
            <div className="d-flex flex-column flex-md-row align-items-center gap-3">
              <span className="icon-box icon-box-lg tone-violet"><i className="bi bi-shield-check" /></span>
              <div>
                <div className="fs-3 fw-800" style={{ color: "var(--ms-navy)" }}>0</div>
                <div className="text-muted-ms small">Double bookings</div>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </Container>

    {/* Departments */}
    <section className="section">
      <Container>
        <div className="text-center mb-5">
          <span className="eyebrow mb-2">Departments</span>
          <h2>Care for every need</h2>
          <p className="text-muted-ms">Browse our departments and find the right expert for your health concern.</p>
        </div>
        <Row className="g-3 g-lg-4">
          <Col xs={6} md={4} lg={3}>
            <Link to="/doctors" className="card-soft dept-card hover-lift">
              <span className="icon-box icon-box-lg"><i className="bi bi-heart-pulse" /></span>
              <h6>Cardiology</h6>
            </Link>
          </Col>
          <Col xs={6} md={4} lg={3}>
            <Link to="/doctors" className="card-soft dept-card hover-lift">
              <span className="icon-box icon-box-lg"><i className="bi bi-activity" /></span>
              <h6>Neurology</h6>
            </Link>
          </Col>
          <Col xs={6} md={4} lg={3}>
            <Link to="/doctors" className="card-soft dept-card hover-lift">
              <span className="icon-box icon-box-lg"><i className="bi bi-person-walking" /></span>
              <h6>Orthopedics</h6>
            </Link>
          </Col>
          <Col xs={6} md={4} lg={3}>
            <Link to="/doctors" className="card-soft dept-card hover-lift">
              <span className="icon-box icon-box-lg"><i className="bi bi-emoji-smile" /></span>
              <h6>Pediatrics</h6>
            </Link>
          </Col>
        </Row>
      </Container>
    </section>

    {/* How it works */}
    <section className="section section-alt">
      <Container>
        <div className="text-center mb-5">
          <span className="eyebrow mb-2">How it works</span>
          <h2>Three simple steps to better care</h2>
        </div>
        <Row className="g-4 pt-3">
          <Col md={4}>
            <div className="card-soft step-card hover-lift">
              <span className="step-number">1</span>
              <span className="icon-box icon-box-lg mb-3"><i className="bi bi-search" /></span>
              <h5>Find your doctor</h5>
              <p className="text-muted-ms mb-0">Search by department or name and compare experience and fees.</p>
            </div>
          </Col>
          <Col md={4}>
            <div className="card-soft step-card hover-lift">
              <span className="step-number">2</span>
              <span className="icon-box icon-box-lg mb-3"><i className="bi bi-calendar2-check" /></span>
              <h5>Pick a time slot</h5>
              <p className="text-muted-ms mb-0">See live availability and book a slot that suits you in seconds.</p>
            </div>
          </Col>
          <Col md={4}>
            <div className="card-soft step-card hover-lift">
              <span className="step-number">3</span>
              <span className="icon-box icon-box-lg mb-3"><i className="bi bi-chat-heart" /></span>
              <h5>Visit &amp; get care</h5>
              <p className="text-muted-ms mb-0">Get reminders, meet your doctor and download your prescription.</p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>

    {/* Features */}
    <section className="section">
      <Container>
        <div className="text-center mb-5">
          <span className="eyebrow mb-2">Why MediSlot</span>
          <h2>Everything you need in one place</h2>
        </div>
        <Row className="g-3 g-lg-4">
          <Col md={6}>
            <div className="card-soft feature-item hover-lift">
              <span className="icon-box icon-box-lg"><i className="bi bi-shield-check" /></span>
              <div>
                <h5 className="fs-6 mb-1">No double bookings</h5>
                <p className="text-muted-ms mb-0 small">Every slot is protected so your time is always reserved for you.</p>
              </div>
            </div>
          </Col>
          <Col md={6}>
            <div className="card-soft feature-item hover-lift">
              <span className="icon-box icon-box-lg tone-amber"><i className="bi bi-bell" /></span>
              <div>
                <h5 className="fs-6 mb-1">Smart reminders</h5>
                <p className="text-muted-ms mb-0 small">Email alerts 24 hours and 1 hour before every appointment.</p>
              </div>
            </div>
          </Col>
          <Col md={6}>
            <div className="card-soft feature-item hover-lift">
              <span className="icon-box icon-box-lg tone-blue"><i className="bi bi-file-earmark-medical" /></span>
              <div>
                <h5 className="fs-6 mb-1">Digital prescriptions</h5>
                <p className="text-muted-ms mb-0 small">Access and download your prescriptions as PDF whenever you need.</p>
              </div>
            </div>
          </Col>
          <Col md={6}>
            <div className="card-soft feature-item hover-lift">
              <span className="icon-box icon-box-lg tone-violet"><i className="bi bi-arrow-repeat" /></span>
              <div>
                <h5 className="fs-6 mb-1">Easy reschedule</h5>
                <p className="text-muted-ms mb-0 small">Plans changed? Move or cancel your visit in just a few taps.</p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>

    {/* CTA */}
    <section className="pb-5">
      <Container>
        <div className="cta-banner">
          <Row className="align-items-center g-4">
            <Col lg={8}>
              <h2 className="mb-2">Ready to take charge of your health?</h2>
              <p className="mb-0" style={{ color: "rgba(255,255,255,0.8)" }}>Create a free account and book your first appointment today.</p>
            </Col>
            <Col lg={4} className="d-flex flex-column flex-sm-row gap-2 justify-content-lg-end">
              <Link to="/register" className="btn btn-light btn-lg text-primary">Create account</Link>
              <Link to="/doctors" className="btn btn-outline-light btn-lg">Find a doctor</Link>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  </>
);

export default Home;