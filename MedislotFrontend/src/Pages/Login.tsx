import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Alert, Button, Form, InputGroup } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../Components/layout/AuthLayout";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { clearError, login } from "../redux/slices/AuthSlice";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(login({ email: email.trim(), password }));
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to continue to your MediSlot account.">
      <Form onSubmit={handleSubmit}>
        {error && <Alert variant="danger">{error}</Alert>}

        <Form.Group className="mb-3">
          <Form.Label>Email address</Form.Label>
          <InputGroup>
            <InputGroup.Text><i className="bi bi-envelope" /></InputGroup.Text>
            <Form.Control
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </InputGroup>
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Password</Form.Label>
          <InputGroup>
            <InputGroup.Text><i className="bi bi-lock" /></InputGroup.Text>
            <Form.Control
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </InputGroup>
        </Form.Group>

        <div className="text-end mb-4">
          <Link to="/forgot-password" className="small fw-semibold">Forgot password?</Link>
        </div>

        <Button type="submit" size="lg" className="w-100 mb-4" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </Button>

        <p className="text-center text-muted-ms mb-0">
          New to MediSlot? <Link to="/register" className="fw-semibold">Create an account</Link>
        </p>
      </Form>
    </AuthLayout>
  );
};

export default Login;