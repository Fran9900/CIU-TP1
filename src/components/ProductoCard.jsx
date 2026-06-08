import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import MensajeConfirmacion from './MensajeConfirmacion';
import { FaCartPlus } from 'react-icons/fa';

const ProductoCard = ({ producto }) => {
  const { agregarAlCarrito, carrito, modificarCantidad, eliminarDelCarrito } = useContext(CartContext);
  const [mostrarMensaje, setMostrarMensaje] = useState(false);

  const itemEnCarrito = carrito.find(item => item.id === producto.id);
  const cantidadEnCarrito = itemEnCarrito ? itemEnCarrito.cantidad : 0;
  const stockDisponible = producto.stock - cantidadEnCarrito;
  const sinStock = producto.stock === 0 && !itemEnCarrito;

  const manejarRestar = () => {
    if (!itemEnCarrito) return;

    if (itemEnCarrito.cantidad > 1) {
      modificarCantidad(producto.id, itemEnCarrito.cantidad - 1, producto.stock);
    } else {
      setMostrarMensaje(true);
    }
  };

  const manejarSumar = () => {
    if (stockDisponible > 0) {
      agregarAlCarrito(producto, 1);
    }
  };

  const manejarEliminarConfirmado = () => {
    eliminarDelCarrito(producto.id);
    setMostrarMensaje(false);
  };

  return (
    <Card className="h-100 shadow-sm border-0 product-card">
      <div className="position-relative">
        <Card.Img 
          variant="top" 
          src={producto.imagen} 
          alt={producto.nombre} 
          style={{ height: '200px', objectFit: 'cover' }}
        />
        {producto.stock === 0 && !itemEnCarrito && (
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
          <small className={stockDisponible <= 0 ? 'text-danger' : 'text-muted'}>
            Disponible: {stockDisponible}
          </small>
        </div>

        <div className="d-grid gap-2">
          <Button 
            as={Link} 
            to={`/producto/${producto.id}`} 
            variant="outline-primary"
          >
            Ver Detalle
          </Button>

          {itemEnCarrito ? (
            <div className="d-flex align-items-center gap-2">
              <Button
                variant="outline-secondary"
                onClick={manejarRestar}
                className="flex-grow-1"
              >
                -
              </Button>
              <div className="px-3 py-2 border rounded text-center fw-bold" style={{ minWidth: '55px' }}>
                {itemEnCarrito.cantidad}
              </div>
              <Button
                variant="outline-secondary"
                onClick={manejarSumar}
                disabled={stockDisponible <= 0}
                className="flex-grow-1"
              >
                +
              </Button>
            </div>
          ) : (
            <Button 
              variant={sinStock ? "secondary" : "primary"}
              disabled={sinStock}
              onClick={() => agregarAlCarrito(producto)}
              className="d-flex align-items-center justify-content-center"
            >
              <FaCartPlus className="me-2" />
              {sinStock ? "No disponible" : "Agregar"}
            </Button>
          )}
        </div>
      </Card.Body>

      <MensajeConfirmacion
        mostrar={mostrarMensaje}
        titulo="Eliminar producto"
        mensaje={`¿Deseas eliminar "${producto.nombre}" del carrito?`}
        textoConfirmar="Eliminar"
        textoCancelar="Cancelar"
        onAceptar={manejarEliminarConfirmado}
        onCancelar={() => setMostrarMensaje(false)}
      />
    </Card>
  );
};

export default ProductoCard;
