import { Container, Nav, Navbar as BsNavbar } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";
import Logo from "../Logo";

const links = [
  { to: "/", label: "Home" },
  { to: "/doctors", label: "Doctors" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => (
  <BsNavbar expand="lg" sticky="top" className="bg-white border-bottom py-3">
    <Container>
      <BsNavbar.Brand as="span" className="me-4">
        <Logo />
      </BsNavbar.Brand>
      <BsNavbar.Toggle aria-controls="main-nav" />
      <BsNavbar.Collapse id="main-nav">
        <Nav className="me-auto">
          {links.map((l) => (
            <Nav.Link key={l.to} as={NavLink} to={l.to} end={l.to === "/"} className="fw-semibold">
              {l.label}
            </Nav.Link>
          ))}
        </Nav>
        <div className="d-flex gap-2 mt-3 mt-lg-0">
          <Link to="/login" className="btn btn-outline-primary">Login</Link>
          <Link to="/register" className="btn btn-primary">Get Started</Link>
        </div>
      </BsNavbar.Collapse>
    </Container>
  </BsNavbar>
);

export default Navbar;