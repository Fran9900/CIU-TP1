import { useContext } from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import CarritoItem from '../components/CarritoItem';
import { FaArrowRight, FaShoppingCart } from 'react-icons/fa';

const Carrito = () => {
  const { carrito, totalGeneral, cantidadTotal, vaciarCarrito } = useContext(CartContext);
  const navigate = useNavigate();

  if (carrito.length === 0) {
    return (
      <Container className="py-5 text-center">
        <div className="py-5">
          <FaShoppingCart size={80} className="text-muted mb-4 opacity-50" />
          <h2 className="fw-bold text-muted mb-4">Tu carrito está vacío</h2>
          <p className="text-muted mb-5">Parece que aún no has agregado ningún producto a tu carrito.</p>
          <Button as={Link} to="/productos" variant="primary" size="lg" className="px-5 rounded-pill fw-bold">
            Ir al Catálogo
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h2 className="fw-bold mb-4">Tu Carrito de Compras</h2>
      <Row className="g-4">
        <Col lg={8}>
          <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
            <span className="fw-bold text-muted">Tienes {cantidadTotal} productos en tu carrito</span>
            <Button variant="link" className="text-danger p-0 text-decoration-none" onClick={vaciarCarrito}>
              Vaciar carrito
            </Button>
          </div>
          {carrito.map((item) => (
            <CarritoItem key={item.id} item={item} />
          ))}
        </Col>
        <Col lg={4}>
          <Card className="shadow-sm border-0 sticky-top" style={{ top: '100px' }}>
            <Card.Body className="p-4">
              <h4 className="fw-bold mb-4 border-bottom pb-3">Resumen de Compra</h4>
              
              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted">Subtotal</span>
                <span className="fw-bold">${totalGeneral}</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted">Envío</span>
                <span className="fw-bold text-success">Gratis</span>
              </div>
              
              <hr className="my-4" />
              
              <div className="d-flex justify-content-between mb-4">
                <span className="fs-5 fw-bold">Total</span>
                <span className="fs-4 fw-bold text-primary">${totalGeneral}</span>
              </div>
              
              <div className="d-grid">
                <Button 
                  variant="primary" 
                  size="lg" 
                  className="fw-bold py-3 d-flex justify-content-center align-items-center"
                  onClick={() => navigate('/contacto')}
                >
                  Finalizar Compra <FaArrowRight className="ms-2" />
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Carrito;
