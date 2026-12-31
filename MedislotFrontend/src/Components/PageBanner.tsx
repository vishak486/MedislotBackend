import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

interface PageBannerProps {
  crumb: string;
  title: string;
  subtitle?: string;
}

const PageBanner = ({ crumb, title, subtitle }: PageBannerProps) => (
  <section className="text-white" style={{ background: "linear-gradient(135deg, var(--ms-navy), #0f766e)", padding: "3.5rem 0 6rem" }}>
    <Container>
      <nav aria-label="breadcrumb" className="small mb-2" style={{ opacity: 0.8 }}>
        <Link to="/" className="text-white text-decoration-none">Home</Link>
        <span className="mx-2">/</span>
        <span>{crumb}</span>
      </nav>
      <h1 className="mb-2 text-white">{title}</h1>
      {subtitle && <p className="mb-0" style={{ opacity: 0.85, maxWidth: 560 }}>{subtitle}</p>}
    </Container>
  </section>
);

export default PageBanner;