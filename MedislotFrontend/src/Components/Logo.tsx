import { Link } from "react-router-dom";

interface LogoProps {
  light?: boolean;
}

const Logo = ({ light = false }: LogoProps) => (
  <Link to="/" className="d-inline-flex align-items-center gap-2 text-decoration-none">
    <span className="icon-box">
      <i className="bi bi-heart-pulse-fill" />
    </span>
    <span className="fs-4 fw-bold" style={{ color: light ? "#fff" : "var(--ms-navy)" }}>
      <span className="text-white">Medi</span><span className="text-gradient">Slot</span>
    </span>
  </Link>
);

export default Logo;