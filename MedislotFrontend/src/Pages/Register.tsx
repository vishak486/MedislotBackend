import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Alert, Button, Col, Form, InputGroup, Row } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../Components/layout/AuthLayout";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { clearError, register } from "../redux/slices/AuthSlice";

const Register = () => {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [localError, setLocalError] = useState("");

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useAppSelector((state) => state.auth);

  // When the page opens, remove any old error message
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  // When a user is logged in, go to the page for their role
  useEffect(() => {
    if (user?.role === "Admin") navigate("/admin");
    else if (user?.role === "Doctor") navigate("/doctor");
    else if (user?.role === "Patient") navigate("/patient");
  }, [user, navigate]);

  // One function updates whichever field the user is typing in
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setLocalError("Passwords do not match.");
      return;
    }

    setLocalError("");
    dispatch(
      register({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
        phone: form.phone.trim(),
      })
    );
  };

  return (
    <AuthLayout wide title="Create your account" subtitle="Register as a patient and book your first appointment in minutes.">
      <Form onSubmit={handleSubmit}>
        {(localError || error) && <Alert variant="danger">{localError || error}</Alert>}

        <Row className="g-3">
          <Col md={6}>
            <Form.Label>Full name</Form.Label>
            <InputGroup>
              <InputGroup.Text><i className="bi bi-person" /></InputGroup.Text>
              <Form.Control
                name="fullName"
                placeholder="Your full name"
                value={form.fullName}
                onChange={handleChange}
                required
              />
            </InputGroup>
          </Col>
          <Col md={6}>
            <Form.Label>Phone</Form.Label>
            <InputGroup>
              <InputGroup.Text><i className="bi bi-telephone" /></InputGroup.Text>
              <Form.Control
                name="phone"
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={handleChange}
              />
            </InputGroup>
          </Col>
          <Col xs={12}>
            <Form.Label>Email address</Form.Label>
            <InputGroup>
              <InputGroup.Text><i className="bi bi-envelope" /></InputGroup.Text>
              <Form.Control
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </InputGroup>
          </Col>
          <Col md={6}>
            <Form.Label>Password</Form.Label>
            <InputGroup>
              <InputGroup.Text><i className="bi bi-lock" /></InputGroup.Text>
              <Form.Control
                type="password"
                name="password"
                placeholder="Min. 8 characters"
                value={form.password}
                onChange={handleChange}
                minLength={8}
                required
              />
            </InputGroup>
          </Col>
          <Col md={6}>
            <Form.Label>Confirm password</Form.Label>
            <InputGroup>
              <InputGroup.Text><i className="bi bi-lock-fill" /></InputGroup.Text>
              <Form.Control
                type="password"
                name="confirmPassword"
                placeholder="Repeat password"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
            </InputGroup>
          </Col>
          <Col xs={12}>
            <Button type="submit" size="lg" className="w-100" disabled={loading}>
              {loading ? "Creating account..." : "Create account"}
            </Button>
          </Col>
        </Row>
        <p className="text-center text-muted-ms mt-4 mb-0">
          Already have an account? <Link to="/login" className="fw-semibold">Sign in</Link>
        </p>
      </Form>
    </AuthLayout>
  );
};

export default Register;