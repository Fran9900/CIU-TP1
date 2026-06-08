import { useState, useEffect } from 'react';
import { Container, Row, Col, Form, InputGroup } from 'react-bootstrap';
import ProductoCard from '../components/ProductoCard';
import { productos as productosDB } from '../data/productos';
import { FaSearch } from 'react-icons/fa';

const Productos = () => {
  const [busqueda, setBusqueda] = useState("");
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todas");
  const [paginaActual, setPaginaActual] = useState(1);

  const productosPorPagina = 8;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [paginaActual]);

  // Obtener categorías únicas
  const categorias = ["Todas", ...new Set(productosDB.map(p => p.categoria))];

  // Aplicar filtros
  const productosFiltrados = productosDB.filter(producto => {
    const coincideBusqueda = producto.nombre.toLowerCase().includes(busqueda.toLowerCase());
    const coincideCategoria = categoriaSeleccionada === "Todas" || producto.categoria === categoriaSeleccionada;
    return coincideBusqueda && coincideCategoria;
  });

  const totalPaginas = Math.max(1, Math.ceil(productosFiltrados.length / productosPorPagina));
  const indiceInicio = (paginaActual - 1) * productosPorPagina;
  const productosPaginados = productosFiltrados.slice(indiceInicio, indiceInicio + productosPorPagina);

  const maxPaginasVisibles = 4;
  const paginaInicio = Math.min(
    Math.max(1, paginaActual - 1),
    Math.max(1, totalPaginas - maxPaginasVisibles + 1)
  );
  const paginasMostradas = Array.from(
    { length: Math.min(maxPaginasVisibles, totalPaginas) },
    (_, i) => paginaInicio + i
  );

  const handlePagina = (nuevaPagina) => {
    if (nuevaPagina < 1 || nuevaPagina > totalPaginas) return;
    setPaginaActual(nuevaPagina);
  };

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
              onChange={(e) => {
                setBusqueda(e.target.value);
                setPaginaActual(1);
              }}
            />
          </InputGroup>
        </Col>
        <Col md={6}>
          <Form.Label className="fw-bold">Filtrar por categoría</Form.Label>
          <Form.Select 
            value={categoriaSeleccionada}
            onChange={(e) => {
              setCategoriaSeleccionada(e.target.value);
              setPaginaActual(1);
            }}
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
        <>
          <Row xs={1} md={2} lg={3} xl={4} className="g-4">
            {productosPaginados.map(producto => (
              <Col key={producto.id}>
                <ProductoCard producto={producto} />
              </Col>
            ))}
          </Row>

          <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3 mt-4">
            <div className="text-muted">Página {paginaActual} de {totalPaginas}</div>
            <div className="d-flex align-items-center">
              <button
                type="button"
                className="btn btn-outline-primary me-2"
                onClick={() => handlePagina(paginaActual - 1)}
                disabled={paginaActual === 1}
              >
                Anterior
              </button>

              {paginaInicio > 1 && (
                <span className="badge bg-secondary text-white me-2">...</span>
              )}

              {paginasMostradas.map((numero) => (
                <button
                  key={numero}
                  type="button"
                  className={`btn ${numero === paginaActual ? 'btn-primary' : 'btn-outline-primary'} me-2`}
                  onClick={() => handlePagina(numero)}
                >
                  {numero}
                </button>
              ))}

              {paginaInicio + paginasMostradas.length - 1 < totalPaginas && (
                <span className="badge bg-secondary text-white">...</span>
              )}

              <button
                type="button"
                className="btn btn-outline-primary ms-2"
                onClick={() => handlePagina(paginaActual + 1)}
                disabled={paginaActual === totalPaginas}
              >
                Siguiente
              </button>
            </div>
          </div>
        </>
      )}
    </Container>
  );
};

export default Productos;
