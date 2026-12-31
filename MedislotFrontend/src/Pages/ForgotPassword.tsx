import { Button, Form, InputGroup } from "react-bootstrap";
import { Link } from "react-router-dom";
import AuthLayout from "../Components/layout/AuthLayout";

const ForgotPassword = () => (
  <AuthLayout title="Forgot your password?" subtitle="Enter your email and we'll send you a link to reset it.">
    <Form>
      <Form.Group className="mb-4">
        <Form.Label>Email address</Form.Label>
        <InputGroup>
          <InputGroup.Text><i className="bi bi-envelope" /></InputGroup.Text>
          <Form.Control type="email" placeholder="you@example.com" />
        </InputGroup>
      </Form.Group>

      <Button type="submit" size="lg" className="w-100 mb-4">Send reset link</Button>

      <p className="text-center text-muted-ms mb-0">
        <Link to="/login" className="fw-semibold"><i className="bi bi-arrow-left me-1" />Back to sign in</Link>
      </p>
    </Form>
  </AuthLayout>
);

export default ForgotPassword;