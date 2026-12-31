import { Button, Col, Form, InputGroup, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import AuthLayout from "../Components/layout/AuthLayout";

const Register = () => (
  <AuthLayout wide title="Create your account" subtitle="Register as a patient and book your first appointment in minutes.">
    <Form>
      <Row className="g-3">
        <Col md={6}>
          <Form.Label>Full name</Form.Label>
          <InputGroup>
            <InputGroup.Text><i className="bi bi-person" /></InputGroup.Text>
            <Form.Control placeholder="Your full name" />
          </InputGroup>
        </Col>
        <Col md={6}>
          <Form.Label>Phone</Form.Label>
          <InputGroup>
            <InputGroup.Text><i className="bi bi-telephone" /></InputGroup.Text>
            <Form.Control placeholder="+91 98765 43210" />
          </InputGroup>
        </Col>
        <Col xs={12}>
          <Form.Label>Email address</Form.Label>
          <InputGroup>
            <InputGroup.Text><i className="bi bi-envelope" /></InputGroup.Text>
            <Form.Control type="email" placeholder="you@example.com" />
          </InputGroup>
        </Col>
        <Col md={6}>
          <Form.Label>Password</Form.Label>
          <InputGroup>
            <InputGroup.Text><i className="bi bi-lock" /></InputGroup.Text>
            <Form.Control type="password" placeholder="Min. 8 characters" />
          </InputGroup>
        </Col>
        <Col md={6}>
          <Form.Label>Confirm password</Form.Label>
          <InputGroup>
            <InputGroup.Text><i className="bi bi-lock-fill" /></InputGroup.Text>
            <Form.Control type="password" placeholder="Repeat password" />
          </InputGroup>
        </Col>
        <Col xs={12}>
          <Button type="submit" size="lg" className="w-100">Create account</Button>
        </Col>
      </Row>
      <p className="text-center text-muted-ms mt-4 mb-0">
        Already have an account? <Link to="/login" className="fw-semibold">Sign in</Link>
      </p>
    </Form>
  </AuthLayout>
);

export default Register;