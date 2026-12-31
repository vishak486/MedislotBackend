import { Button, Form, InputGroup } from "react-bootstrap";
import { Link } from "react-router-dom";
import AuthLayout from "../Components/layout/AuthLayout";

const Login = () => (
  <AuthLayout title="Welcome back" subtitle="Sign in to continue to your MediSlot account.">
    <Form>
      <Form.Group className="mb-3">
        <Form.Label>Email address</Form.Label>
        <InputGroup>
          <InputGroup.Text><i className="bi bi-envelope" /></InputGroup.Text>
          <Form.Control type="email" placeholder="you@example.com" />
        </InputGroup>
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Password</Form.Label>
        <InputGroup>
          <InputGroup.Text><i className="bi bi-lock" /></InputGroup.Text>
          <Form.Control type="password" placeholder="••••••••" />
        </InputGroup>
      </Form.Group>

      <div className="text-end mb-4">
        <Link to="/forgot-password" className="small fw-semibold">Forgot password?</Link>
      </div>

      <Button type="submit" size="lg" className="w-100 mb-4">Sign in</Button>

      <p className="text-center text-muted-ms mb-0">
        New to MediSlot? <Link to="/register" className="fw-semibold">Create an account</Link>
      </p>
    </Form>
  </AuthLayout>
);

export default Login;