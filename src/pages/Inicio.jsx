import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Inicio = () => {
  return (
    <div className="inicio-page">
      {/* Hero Section */}
      <div className="bg-dark text-white py-5 text-center mb-5 hero-section" style={{ background: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80") center/cover no-repeat', minHeight: '500px', display: 'flex', alignItems: 'center' }}>
        <Container>
          <h1 className="display-3 fw-bold mb-4" style={{ color: 'gold' }}>Bienvenido a TechStore</h1>
          <p className="lead mb-5 fs-4">
            Descubre la última tecnología al mejor precio. Laptops, smartphones y mucho más.
          </p>
          <Button as={Link} to="/productos" variant="primary" size="lg" className="px-5 py-3 fs-5 fw-bold rounded-pill">
            Explorar Catálogo
          </Button>
        </Container>
      </div>

      {/* Featured Section */}
      <Container className="my-5">
        <h2 className="text-center fw-bold mb-5">¿Por qué elegirnos?</h2>
        <Row className="text-center g-4">
          <Col md={4}>
            <div className="p-4 border rounded-3 bg-white shadow-sm h-100">
              <h3 className="fw-bold mb-3">Envíos Rápidos</h3>
              <p className="text-muted">Despachamos tus productos en menos de 24 horas a todo el país.</p>
            </div>
          </Col>
          <Col md={4}>
            <div className="p-4 border rounded-3 bg-white shadow-sm h-100">
              <h3 className="fw-bold mb-3">Garantía Oficial</h3>
              <p className="text-muted">Todos nuestros productos cuentan con garantía directa de fábrica.</p>
            </div>
          </Col>
          <Col md={4}>
            <div className="p-4 border rounded-3 bg-white shadow-sm h-100">
              <h3 className="fw-bold mb-3">Soporte 24/7</h3>
              <p className="text-muted">Nuestro equipo de soporte técnico está disponible para ayudarte en todo momento.</p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Inicio;
