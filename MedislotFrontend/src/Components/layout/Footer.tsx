import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import Logo from "../Logo";

const muted = { color: "rgba(255,255,255,0.7)" };
const Footer = () => {
    return (
        <>
            <footer style={{ background: "var(--ms-navy)", color: "#fff" }}>
                <Container className="py-5">
                    <Row className="g-4">
                        <Col lg={5}>
                            <Logo light />
                            <p className="mt-3 mb-0" style={{ ...muted, maxWidth: 380 }}>
                                MediSlot is a clinic appointment system for booking doctors, managing schedules and keeping prescriptions in one place.
                            </p>
                        </Col>
                        <Col xs={6} lg={2}>
                            <h6 className="mb-3">Explore</h6>
                            <ul className="list-unstyled mb-0">
                                <li className="mb-2"><Link to="/" className="text-decoration-none" style={muted}>Home</Link></li>
                                <li className="mb-2"><Link to="/doctors" className="text-decoration-none" style={muted}>Doctors</Link></li>
                                <li className="mb-2"><Link to="/about" className="text-decoration-none" style={muted}>About</Link></li>
                                <li className="mb-2"><Link to="/contact" className="text-decoration-none" style={muted}>Contact</Link></li>
                            </ul>
                        </Col>
                        <Col xs={6} lg={2}>
                            <h6 className="mb-3">Account</h6>
                            <ul className="list-unstyled mb-0">
                                <li className="mb-2"><Link to="/login" className="text-decoration-none" style={muted}>Login</Link></li>
                                <li className="mb-2"><Link to="/register" className="text-decoration-none" style={muted}>Register</Link></li>
                                <li className="mb-2"><Link to="/forgot-password" className="text-decoration-none" style={muted}>Forgot password</Link></li>
                            </ul>
                        </Col>
                        <Col lg={3}>
                            <h6 className="mb-3">Contact</h6>
                            <ul className="list-unstyled mb-0" style={muted}>
                                <li className="mb-2"><i className="bi bi-envelope me-2" />support@medislot.com</li>
                                <li className="mb-2"><i className="bi bi-clock me-2" />Mon–Sat, 8am – 8pm</li>
                            </ul>
                        </Col>
                    </Row>
                </Container>
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                    <Container className="py-3 small text-center" style={muted}>
                        © {new Date().getFullYear()} MediSlot. All rights reserved.
                    </Container>
                </div>
            </footer>
        </>
    )
}

export default Footer