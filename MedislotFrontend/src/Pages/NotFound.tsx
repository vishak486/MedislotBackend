import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="section text-center">
    <Container>
      <div className="not-found-code text-gradient">404</div>
      <h2 className="mb-2">Page not found</h2>
      <p className="text-muted-ms mb-4">The page you are looking for doesn't exist or has been moved.</p>
      <Link to="/" className="btn btn-primary btn-lg"><i className="bi bi-house me-2" />Back to home</Link>
    </Container>
  </section>
);

export default NotFound;
