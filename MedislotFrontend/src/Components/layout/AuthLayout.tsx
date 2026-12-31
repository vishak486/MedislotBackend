import type { ReactNode } from "react";
import { Col, Container, Row } from "react-bootstrap";
import Logo from "../Logo";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  wide?: boolean;
  children: ReactNode;
}

const AuthLayout = ({ title, subtitle, wide = false, children }: AuthLayoutProps) => (
  <Row className="g-0 min-vh-100 mx-0">
    {/* Side panel (desktop only) */}
    <Col lg={5} className="d-none d-lg-flex flex-column justify-content-between text-white p-5"
      style={{ background: "linear-gradient(135deg, var(--ms-navy), #0f766e)" }}>
      <Logo light />
      <div>
        <h2 className="text-white mb-4">Your clinic visits, organised in one place.</h2>
        <ul className="list-unstyled mb-0">
          <li className="mb-3"><i className="bi bi-calendar-check me-2" />Book doctors in minutes</li>
          <li className="mb-3"><i className="bi bi-bell me-2" />Smart email reminders</li>
          <li className="mb-3"><i className="bi bi-file-earmark-medical me-2" />Prescriptions as PDF</li>
          <li><i className="bi bi-shield-lock me-2" />Secure, role-based access</li>
        </ul>
      </div>
      <small style={{ opacity: 0.7 }}>© {new Date().getFullYear()} MediSlot</small>
    </Col>

    {/* Form side */}
    <Col lg={7} className="d-flex align-items-center justify-content-center p-4 p-md-5">
      <Container style={{ maxWidth: wide ? 640 : 440 }}>
        <div className="d-lg-none mb-4"><Logo /></div>
        <h2 className="mb-1">{title}</h2>
        <p className="text-muted-ms mb-4">{subtitle}</p>
        {children}
      </Container>
    </Col>
  </Row>
);

export default AuthLayout;