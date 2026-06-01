import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { FaCartPlus } from 'react-icons/fa';

const ProductoCard = ({ producto }) => {
  const { agregarAlCarrito, carrito } = useContext(CartContext);

  const itemEnCarrito = carrito.find(item => item.id === producto.id);
  const stockDisponible = itemEnCarrito 
    ? producto.stock - itemEnCarrito.cantidad 
    : producto.stock;

  const sinStock = stockDisponible <= 0;

  return (
    <Card className="h-100 shadow-sm border-0 product-card">
      <div className="position-relative">
        <Card.Img 
          variant="top" 
          src={producto.imagen} 
          alt={producto.nombre} 
          style={{ height: '200px', objectFit: 'cover' }}
        />
        {producto.stock === 0 && (
          <Badge bg="danger" className="position-absolute top-0 end-0 m-2 fs-6">
            Sin Stock
          </Badge>
        )}
      </div>
      <Card.Body className="d-flex flex-column">
        <Badge bg="secondary" className="mb-2 align-self-start">{producto.categoria}</Badge>
        <Card.Title className="fw-bold">{producto.nombre}</Card.Title>
        <Card.Text className="text-muted flex-grow-1">
          {producto.descripcion.substring(0, 60)}...
        </Card.Text>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span className="fs-4 fw-bold text-primary">${producto.precio}</span>
          <small className="text-muted">Stock: {producto.stock}</small>
        </div>
        <div className="d-grid gap-2">
          <Button 
            as={Link} 
            to={`/producto/${producto.id}`} 
            variant="outline-primary"
          >
            Ver Detalle
          </Button>
          <Button 
            variant={sinStock ? "secondary" : "primary"}
            disabled={sinStock}
            onClick={() => agregarAlCarrito(producto)}
            className="d-flex align-items-center justify-content-center"
          >
            <FaCartPlus className="me-2" />
            {sinStock ? "No disponible" : "Agregar"}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductoCard;
