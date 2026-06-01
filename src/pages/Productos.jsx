import { useState } from 'react';
import { Container, Row, Col, Form, InputGroup } from 'react-bootstrap';
import ProductoCard from '../components/ProductoCard';
import { productos as productosDB } from '../data/productos';
import { FaSearch } from 'react-icons/fa';

const Productos = () => {
  const [busqueda, setBusqueda] = useState("");
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todas");

  // Obtener categorías únicas
  const categorias = ["Todas", ...new Set(productosDB.map(p => p.categoria))];

  // Aplicar filtros
  const productosFiltrados = productosDB.filter(producto => {
    const coincideBusqueda = producto.nombre.toLowerCase().includes(busqueda.toLowerCase());
    const coincideCategoria = categoriaSeleccionada === "Todas" || producto.categoria === categoriaSeleccionada;
    return coincideBusqueda && coincideCategoria;
  });

  return (
    <Container className="py-5">
      <h2 className="fw-bold mb-4">Catálogo de Productos</h2>
      
      <Row className="mb-5 bg-white p-4 rounded shadow-sm border">
        <Col md={6} className="mb-3 mb-md-0">
          <Form.Label className="fw-bold">Buscar por nombre</Form.Label>
          <InputGroup>
            <InputGroup.Text className="bg-primary text-white border-primary"><FaSearch /></InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Ej: Laptop, Smartphone..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </InputGroup>
        </Col>
        <Col md={6}>
          <Form.Label className="fw-bold">Filtrar por categoría</Form.Label>
          <Form.Select 
            value={categoriaSeleccionada}
            onChange={(e) => setCategoriaSeleccionada(e.target.value)}
          >
            {categorias.map((cat, index) => (
              <option key={index} value={cat}>{cat}</option>
            ))}
          </Form.Select>
        </Col>
      </Row>

      {productosFiltrados.length === 0 ? (
        <div className="text-center py-5">
          <h4 className="text-muted">No se encontraron productos con esos filtros.</h4>
          <p>Prueba buscando con otros términos.</p>
        </div>
      ) : (
        <Row xs={1} md={2} lg={3} xl={4} className="g-4">
          {productosFiltrados.map(producto => (
            <Col key={producto.id}>
              <ProductoCard producto={producto} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default Productos;
