import { Col, Container, Form, InputGroup, Pagination, Row } from "react-bootstrap";
import DoctorCard from "../Components/DoctorCard";
import PageBanner from "../Components/PageBanner";

const Doctors = () => (
  <>
    <PageBanner crumb="Doctors" title="Find your doctor" subtitle="Search from our specialists and book the perfect time." />
    <section className="section">
      <Container>
        <div className="card-soft p-3 p-md-4 mb-4" style={{ marginTop: "-3.5rem", position: "relative", zIndex: 2 }}>
          <Row className="g-3">
            <Col md={5}>
              <InputGroup>
                <InputGroup.Text><i className="bi bi-search" /></InputGroup.Text>
                <Form.Control placeholder="Search by doctor name…" />
              </InputGroup>
            </Col>
            <Col sm={6} md={4}>
              <Form.Select aria-label="Department">
                <option>All departments</option>
                <option>Cardiology</option>
                <option>Neurology</option>
                <option>Orthopedics</option>
              </Form.Select>
            </Col>
            <Col sm={6} md={3}>
              <Form.Select aria-label="Sort">
                <option>Lowest fee</option>
                <option>Most experienced</option>
              </Form.Select>
            </Col>
          </Row>
        </div>

        <div className="mb-3">
          <span className="text-muted-ms">Showing <strong>4</strong> doctors</span>
        </div>

        <Row className="g-4">
          <Col sm={6} lg={4} xl={3}>
            <DoctorCard id="1" name="Dr. Arjun Menon" specialization="Interventional Cardiologist" department="Cardiology" experience={12} fee={800} />
          </Col>
          <Col sm={6} lg={4} xl={3}>
            <DoctorCard id="2" name="Dr. Meera Nair" specialization="Neurologist" department="Neurology" experience={9} fee={700} />
          </Col>
          <Col sm={6} lg={4} xl={3}>
            <DoctorCard id="3" name="Dr. Rahul Verma" specialization="Orthopedic Surgeon" department="Orthopedics" experience={15} fee={900} />
          </Col>
          <Col sm={6} lg={4} xl={3}>
            <DoctorCard id="4" name="Dr. Anita Das" specialization="Pediatrician" department="Pediatrics" experience={7} fee={500} />
          </Col>
        </Row>

        <Pagination className="justify-content-center mt-5">
          <Pagination.Prev disabled />
          <Pagination.Item active>1</Pagination.Item>
          <Pagination.Item>2</Pagination.Item>
          <Pagination.Next />
        </Pagination>
      </Container>
    </section>
  </>
);

export default Doctors;