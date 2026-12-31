import { Button, Form, InputGroup } from "react-bootstrap";
import { Link } from "react-router-dom";
import AuthLayout from "../Components/layout/AuthLayout";

const ResetPassword = () => (
  <AuthLayout title="Set a new password" subtitle="Choose a strong password you haven't used before.">
    <Form>
      <Form.Group className="mb-3">
        <Form.Label>New password</Form.Label>
        <InputGroup>
          <InputGroup.Text><i className="bi bi-lock" /></InputGroup.Text>
          <Form.Control type="password" placeholder="Min. 8 characters" />
        </InputGroup>
      </Form.Group>

      <Form.Group className="mb-4">
        <Form.Label>Confirm new password</Form.Label>
        <InputGroup>
          <InputGroup.Text><i className="bi bi-lock-fill" /></InputGroup.Text>
          <Form.Control type="password" placeholder="Repeat password" />
        </InputGroup>
      </Form.Group>

      <Button type="submit" size="lg" className="w-100 mb-4">Reset password</Button>

      <p className="text-center text-muted-ms mb-0">
        <Link to="/login" className="fw-semibold"><i className="bi bi-arrow-left me-1" />Back to sign in</Link>
      </p>
    </Form>
  </AuthLayout>
);

export default ResetPassword;