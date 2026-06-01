import { useContext } from 'react';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { Link, NavLink } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { FaShoppingCart, FaLaptopCode } from 'react-icons/fa';

const CustomNavbar = () => {
  const { cantidadTotal } = useContext(CartContext);

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <FaLaptopCode className="me-2 text-primary" size={24} />
          <span className="fw-bold fs-4">TechStore</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={NavLink} to="/" end className="fs-5 me-3">
              Inicio
            </Nav.Link>
            <Nav.Link as={NavLink} to="/productos" className="fs-5 me-3">
              Catálogo
            </Nav.Link>
            <Nav.Link as={NavLink} to="/contacto" className="fs-5 me-3">
              Contacto
            </Nav.Link>
            <Nav.Link as={NavLink} to="/carrito" className="d-flex align-items-center">
              <div className="position-relative">
                <FaShoppingCart size={24} />
                {cantidadTotal > 0 && (
                  <Badge 
                    pill 
                    bg="danger" 
                    className="position-absolute top-0 start-100 translate-middle"
                    style={{ fontSize: '0.7rem' }}
                  >
                    {cantidadTotal}
                  </Badge>
                )}
              </div>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default CustomNavbar;
