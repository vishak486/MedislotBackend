import { Accordion, Button, Col, Container, Form, Row } from "react-bootstrap";
import PageBanner from "../Components/PageBanner";

const Contact = () => (
  <>
    <PageBanner crumb="Contact" title="Get in touch" subtitle="Questions, feedback or need help? Our team is happy to assist you." />

    <section className="section">
      <Container>
        <Row className="g-4">
          {/* Info cards */}
          <Col lg={5}>
            <Row className="g-3">
              <Col xs={12} md={4} lg={12}>
                <div className="card-soft p-4 d-flex gap-3 hover-lift h-100">
                  <span className="icon-box icon-box-lg"><i className="bi bi-geo-alt" /></span>
                  <div>
                    <h6 className="mb-1">Visit us</h6>
                    <div className="text-muted-ms small">MediSlot Clinic</div>
                    <div className="text-muted-ms small">Kochi, Kerala, India</div>
                  </div>
                </div>
              </Col>
              <Col xs={12} md={4} lg={12}>
                <div className="card-soft p-4 d-flex gap-3 hover-lift h-100">
                  <span className="icon-box icon-box-lg tone-blue"><i className="bi bi-telephone" /></span>
                  <div>
                    <h6 className="mb-1">Call us</h6>
                    <div className="text-muted-ms small">+91 98765 43210</div>
                    <div className="text-muted-ms small">Mon–Sat, 8am – 8pm</div>
                  </div>
                </div>
              </Col>
              <Col xs={12} md={4} lg={12}>
                <div className="card-soft p-4 d-flex gap-3 hover-lift h-100">
                  <span className="icon-box icon-box-lg tone-violet"><i className="bi bi-envelope" /></span>
                  <div>
                    <h6 className="mb-1">Email us</h6>
                    <div className="text-muted-ms small">support@medislot.com</div>
                    <div className="text-muted-ms small">We reply within 24 hours</div>
                  </div>
                </div>
              </Col>
              <Col xs={12} className="d-none d-lg-block">
                <div className="contact-map">
                  <i className="bi bi-map fs-1" />
                  <strong>Map preview</strong>
                </div>
              </Col>
            </Row>
          </Col>

          {/* Message form */}
          <Col lg={7}>
            <div className="card-soft p-4 p-md-5">
              <h3 className="mb-1">Send us a message</h3>
              <p className="text-muted-ms mb-4">Fill in the form and we'll get back to you shortly.</p>
              <Form>
                <Row className="g-3">
                  <Col md={6}>
                    <Form.Label>Full name</Form.Label>
                    <Form.Control placeholder="Your name" />
                  </Col>
                  <Col md={6}>
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" placeholder="you@example.com" />
                  </Col>
                  <Col md={6}>
                    <Form.Label>Phone</Form.Label>
                    <Form.Control placeholder="+91 98765 43210" />
                  </Col>
                  <Col md={6}>
                    <Form.Label>Subject</Form.Label>
                    <Form.Select defaultValue="">
                      <option value="" disabled>Choose a topic</option>
                      <option>Booking help</option>
                      <option>Technical issue</option>
                      <option>Feedback</option>
                    </Form.Select>
                  </Col>
                  <Col xs={12}>
                    <Form.Label>Message</Form.Label>
                    <Form.Control as="textarea" rows={5} placeholder="How can we help you?" />
                  </Col>
                  <Col xs={12}>
                    <Button type="submit" size="lg"><i className="bi bi-send me-2" />Send message</Button>
                  </Col>
                </Row>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>

    {/* FAQ */}
    <section className="section section-alt">
      <Container style={{ maxWidth: 820 }}>
        <div className="text-center mb-5">
          <span className="eyebrow mb-2">FAQ</span>
          <h2>Frequently asked questions</h2>
        </div>
        <Accordion defaultActiveKey="0">
          <Accordion.Item eventKey="0">
            <Accordion.Header>How do I book an appointment?</Accordion.Header>
            <Accordion.Body className="text-muted-ms">Create a free account, search for a doctor, choose an available slot and confirm your booking.</Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="1">
            <Accordion.Header>Can I cancel or reschedule?</Accordion.Header>
            <Accordion.Body className="text-muted-ms">Yes. You can cancel or reschedule from My Appointments up to 2 hours before the start time.</Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="2">
            <Accordion.Header>When will I receive reminders?</Accordion.Header>
            <Accordion.Body className="text-muted-ms">We email you 24 hours and again 1 hour before your appointment.</Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="3">
            <Accordion.Header>How do I download my prescription?</Accordion.Header>
            <Accordion.Body className="text-muted-ms">Open My Prescriptions in your patient dashboard and click Download PDF.</Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </Container>
    </section>
  </>
);

export default Contact;