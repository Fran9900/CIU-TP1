import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebook, FaTwitter, FaInstagram, FaGithub } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <Container>
        <Row className="gy-4">
          <Col md={4} className="text-center text-md-start">
            <h5 className="fw-bold mb-3">TechStore</h5>
            <p className="text-light">
              Tu tienda de confianza para los mejores gadgets y tecnología. Innovación al alcance de tu mano.
            </p>
          </Col>
          <Col md={4} className="text-center">
            <h5 className="fw-bold mb-3">Enlaces Rápidos</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none">Inicio</a></li>
              <li><a href="/productos" className="text-light text-decoration-none">Catálogo</a></li>
              <li><a href="/contacto" className="text-light text-decoration-none">Contacto</a></li>
            </ul>
          </Col>
          <Col md={4} className="text-center text-md-end">
            <h5 className="fw-bold mb-3">Síguenos</h5>
            <div>
              <a href="#" className="text-light me-3"><FaFacebook size={24} /></a>
              <a href="#" className="text-light me-3"><FaTwitter size={24} /></a>
              <a href="#" className="text-light me-3"><FaInstagram size={24} /></a>
              <a href="#" className="text-light"><FaGithub size={24} /></a>
            </div>
          </Col>
        </Row>
        <hr className="my-4 border-secondary" />
        <div className="text-center text-light">
          <small>&copy; {new Date().getFullYear()} TechStore. Todos los derechos reservados.</small>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
