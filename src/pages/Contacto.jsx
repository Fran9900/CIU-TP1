import { useState, useContext } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert, Modal } from 'react-bootstrap';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaLock } from 'react-icons/fa';

const Contacto = () => {
  const { carrito, totalGeneral, vaciarCarrito } = useContext(CartContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    direccion: '',
    localidad: '',
    metodoEntrega: 'envio',
    mensaje: ''
  });

  const [errores, setErrores] = useState({});
  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Limpiar error del campo modificado
    if (errores[name]) {
      setErrores({
        ...errores,
        [name]: null
      });
    }
  };

  const validarFormulario = () => {
    const nuevosErrores = {};
    if (!formData.nombre.trim()) nuevosErrores.nombre = 'El nombre es obligatorio';
    if (!formData.apellido.trim()) nuevosErrores.apellido = 'El apellido es obligatorio';
    if (!formData.email.trim()) {
      nuevosErrores.email = 'El email es obligatorio';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      nuevosErrores.email = 'El formato del email no es válido';
    }
    if (!formData.telefono.trim()) nuevosErrores.telefono = 'El teléfono es obligatorio';
    if (!formData.direccion.trim()) nuevosErrores.direccion = 'La dirección es obligatoria';
    if (!formData.localidad.trim()) nuevosErrores.localidad = 'La localidad es obligatoria';

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (carrito.length === 0) {
      alert("No puedes finalizar una compra con el carrito vacío.");
      return;
    }

    if (validarFormulario()) {
      // Simular procesamiento
      setShowModal(true);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    vaciarCarrito();
    navigate('/');
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg={8}>
          <div className="text-center mb-5">
            <h2 className="fw-bold">Finalizar Compra / Contacto</h2>
            <p className="text-muted">Completa tus datos para confirmar el pedido de tus productos tecnológicos.</p>
          </div>

          {carrito.length === 0 ? (
            <Alert variant="warning" className="text-center p-4">
              <h4 className="alert-heading">Tu carrito está vacío</h4>
              <p>Agrega productos a tu carrito antes de proceder con el checkout.</p>
              <Button variant="primary" onClick={() => navigate('/productos')}>Ir al catálogo</Button>
            </Alert>
          ) : (
            <Card className="shadow-sm border-0">
              <Card.Body className="p-4 p-md-5">
                <Form onSubmit={handleSubmit}>
                  <h4 className="fw-bold mb-4 border-bottom pb-2">Datos de Contacto</h4>
                  
                  <Row className="mb-3">
                    <Form.Group as={Col} md="6" controlId="nombre">
                      <Form.Label>Nombre</Form.Label>
                      <Form.Control
                        type="text"
                        name="nombre"
                        value={formData.nombre}
                        onChange={handleChange}
                        isInvalid={!!errores.nombre}
                        placeholder="Ej: Juan"
                      />
                      <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group as={Col} md="6" controlId="apellido" className="mt-3 mt-md-0">
                      <Form.Label>Apellido</Form.Label>
                      <Form.Control
                        type="text"
                        name="apellido"
                        value={formData.apellido}
                        onChange={handleChange}
                        isInvalid={!!errores.apellido}
                        placeholder="Ej: Pérez"
                      />
                      <Form.Control.Feedback type="invalid">{errores.apellido}</Form.Control.Feedback>
                    </Form.Group>
                  </Row>

                  <Row className="mb-3">
                    <Form.Group as={Col} md="6" controlId="email">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        isInvalid={!!errores.email}
                        placeholder="juan@ejemplo.com"
                      />
                      <Form.Control.Feedback type="invalid">{errores.email}</Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group as={Col} md="6" controlId="telefono" className="mt-3 mt-md-0">
                      <Form.Label>Teléfono</Form.Label>
                      <Form.Control
                        type="text"
                        name="telefono"
                        value={formData.telefono}
                        onChange={handleChange}
                        isInvalid={!!errores.telefono}
                        placeholder="11 1234 5678"
                      />
                      <Form.Control.Feedback type="invalid">{errores.telefono}</Form.Control.Feedback>
                    </Form.Group>
                  </Row>

                  <h4 className="fw-bold mb-4 mt-5 border-bottom pb-2">Datos de Envío</h4>

                  <Row className="mb-3">
                    <Form.Group as={Col} md="6" controlId="direccion">
                      <Form.Label>Dirección</Form.Label>
                      <Form.Control
                        type="text"
                        name="direccion"
                        value={formData.direccion}
                        onChange={handleChange}
                        isInvalid={!!errores.direccion}
                        placeholder="Calle Falsa 123"
                      />
                      <Form.Control.Feedback type="invalid">{errores.direccion}</Form.Control.Feedback>
                    </Form.Group>
                    <Form.Group as={Col} md="6" controlId="localidad" className="mt-3 mt-md-0">
                      <Form.Label>Localidad</Form.Label>
                      <Form.Control
                        type="text"
                        name="localidad"
                        value={formData.localidad}
                        onChange={handleChange}
                        isInvalid={!!errores.localidad}
                        placeholder="Ciudad Autónoma"
                      />
                      <Form.Control.Feedback type="invalid">{errores.localidad}</Form.Control.Feedback>
                    </Form.Group>
                  </Row>

                  <Form.Group className="mb-4" controlId="metodoEntrega">
                    <Form.Label className="fw-bold d-block">Método de entrega</Form.Label>
                    <Form.Check
                      inline
                      type="radio"
                      label="Envío a domicilio (Gratis)"
                      name="metodoEntrega"
                      value="envio"
                      checked={formData.metodoEntrega === 'envio'}
                      onChange={handleChange}
                      id="entrega1"
                    />
                    <Form.Check
                      inline
                      type="radio"
                      label="Retiro en sucursal"
                      name="metodoEntrega"
                      value="retiro"
                      checked={formData.metodoEntrega === 'retiro'}
                      onChange={handleChange}
                      id="entrega2"
                    />
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="mensaje">
                    <Form.Label>Aclaraciones o mensaje (Opcional)</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      name="mensaje"
                      value={formData.mensaje}
                      onChange={handleChange}
                      placeholder="Instrucciones especiales para la entrega..."
                    />
                  </Form.Group>

                  <div className="bg-light p-4 rounded mb-4 d-flex justify-content-between align-items-center">
                    <div>
                      <h5 className="mb-0">Total a pagar:</h5>
                    </div>
                    <h3 className="fw-bold text-primary mb-0">${totalGeneral}</h3>
                  </div>

                  <Button variant="primary" type="submit" size="lg" className="w-100 fw-bold py-3">
                    <FaLock className="me-2" /> Confirmar Compra Simulada
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>

      {/* Modal de Confirmación */}
      <Modal show={showModal} onHide={handleCloseModal} backdrop="static" keyboard={false} centered>
        <Modal.Body className="text-center p-5">
          <FaCheckCircle className="text-success mb-4" size={80} />
          <h2 className="fw-bold mb-3">¡Compra Confirmada!</h2>
          <p className="text-muted fs-5 mb-4">
            Gracias por tu compra, {formData.nombre}. Hemos recibido tu pedido correctamente.
            Te enviaremos los detalles a <strong>{formData.email}</strong>.
          </p>
          <Button variant="primary" size="lg" onClick={handleCloseModal} className="px-5 rounded-pill">
            Volver al Inicio
          </Button>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default Contacto;
