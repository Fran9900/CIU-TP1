import { Card, Button, Form, Row, Col } from 'react-bootstrap';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { FaTrash } from 'react-icons/fa';

const CarritoItem = ({ item }) => {
  const { modificarCantidad, eliminarDelCarrito } = useContext(CartContext);

  return (
    <Card className="mb-3 shadow-sm border-0">
      <Card.Body>
        <Row className="align-items-center">
          <Col xs={3} md={2}>
            <img 
              src={item.imagen} 
              alt={item.nombre} 
              className="img-fluid rounded" 
              style={{ objectFit: 'cover', height: '80px', width: '100%' }}
            />
          </Col>
          <Col xs={9} md={4} className="mb-2 mb-md-0">
            <h5 className="mb-1 fw-bold">{item.nombre}</h5>
            <p className="text-muted mb-0">${item.precio} c/u</p>
          </Col>
          <Col xs={6} md={3}>
            <div className="d-flex align-items-center">
              <Button 
                variant="outline-secondary" 
                size="sm"
                onClick={() => modificarCantidad(item.id, item.cantidad - 1, item.stock)}
                disabled={item.cantidad <= 1}
              >
                -
              </Button>
              <Form.Control 
                type="text" 
                value={item.cantidad} 
                readOnly 
                className="text-center mx-2 p-1" 
                style={{ width: '40px' }}
              />
              <Button 
                variant="outline-secondary" 
                size="sm"
                onClick={() => modificarCantidad(item.id, item.cantidad + 1, item.stock)}
                disabled={item.cantidad >= item.stock}
              >
                +
              </Button>
            </div>
            {item.cantidad >= item.stock && (
              <small className="text-danger mt-1 d-block">Máximo stock</small>
            )}
          </Col>
          <Col xs={3} md={2} className="text-end">
            <span className="fw-bold">${item.precio * item.cantidad}</span>
          </Col>
          <Col xs={3} md={1} className="text-end">
            <Button 
              variant="outline-danger" 
              size="sm"
              onClick={() => eliminarDelCarrito(item.id)}
            >
              <FaTrash />
            </Button>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default CarritoItem;
