import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Button, Badge, Alert } from 'react-bootstrap';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { productos as productosDB } from '../data/productos';
import { FaArrowLeft, FaCartPlus } from 'react-icons/fa';

const DetalleProducto = () => {
  const { id } = useParams();
  const { agregarAlCarrito, carrito } = useContext(CartContext);

  const producto = productosDB.find(p => p.id === parseInt(id));

  if (!producto) {
    return (
      <Container className="py-5 text-center">
        <h2 className="text-danger">Producto no encontrado</h2>
        <Button as={Link} to="/productos" variant="primary" className="mt-3">
          Volver al Catálogo
        </Button>
      </Container>
    );
  }

  const itemEnCarrito = carrito.find(item => item.id === producto.id);

  const stockDisponible =
    itemEnCarrito
      ? producto.stock - itemEnCarrito.cantidad
      : producto.stock;

  const sinStock = stockDisponible <= 0;

  return (
    <Container className="py-5">
      <Button
        as={Link}
        to="/productos"
        variant="link"
        className="text-decoration-none text-muted mb-4 d-inline-flex align-items-center"
      >
        <FaArrowLeft className="me-2" />
        Volver al catálogo
      </Button>

      <div className="bg-white p-4 p-md-5 rounded shadow-sm border">
        <Row className="g-5">
          <Col md={6}>
            <div className="text-center rounded overflow-hidden">
              <img
                src={producto.imagen}
                alt={producto.nombre}
                className="img-fluid"
                style={{ maxHeight: '500px', objectFit: 'contain' }}
              />
            </div>
          </Col>

          <Col md={6} className="d-flex flex-column justify-content-center">
            <Badge
              bg="secondary"
              className="align-self-start mb-3 fs-6 px-3 py-2"
            >
              {producto.categoria}
            </Badge>

            <h1 className="fw-bold mb-3">
              {producto.nombre}
            </h1>

            <p className="fs-3 text-primary fw-bold mb-4">
              ${producto.precio}
            </p>

            <p
              className="text-muted fs-5 mb-4"
              style={{ lineHeight: '1.6' }}
            >
              {producto.descripcion}
            </p>

            {producto.caracteristicas && (
              <div className="mb-4">
                <h5 className="fw-bold mb-3">
                  Características principales
                </h5>

                <ul className="ps-3">
                  {producto.caracteristicas.map((caracteristica, index) => (
                    <li key={index} className="mb-2">
                      {caracteristica}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-light p-3 rounded mb-4 border">
              <h5 className="fw-bold mb-2">
                Disponibilidad
              </h5>

              {stockDisponible <= 0 ? (
                <Alert variant="danger" className="mb-0 py-2">
                  Temporalmente sin stock
                </Alert>
              ) : (
                <p className="mb-0 text-success fw-bold">
                  Stock disponible: {stockDisponible} unidades
                </p>
              )}
            </div>

            <Button
              variant={sinStock ? "secondary" : "primary"}
              size="lg"
              disabled={sinStock}
              onClick={() => agregarAlCarrito(producto)}
              className="d-flex align-items-center justify-content-center py-3 fw-bold"
            >
              <FaCartPlus className="me-2" size={24} />

              {sinStock
                ? "No hay stock disponible"
                : "Agregar al Carrito"}
            </Button>
          </Col>
        </Row>
      </div>
    </Container>
  );
};

export default DetalleProducto;