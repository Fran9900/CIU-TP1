import { Modal, Button } from 'react-bootstrap';

const MensajeConfirmacion = ({
  mostrar,
  titulo,
  mensaje,
  onAceptar,
  onCancelar,
  textoConfirmar = 'Eliminar',
  textoCancelar = 'Cancelar',
}) => (
  <Modal show={mostrar} onHide={onCancelar} centered>
    <Modal.Header closeButton>
      <Modal.Title>{titulo}</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      <p className="mb-0">{mensaje}</p>
    </Modal.Body>
    <Modal.Footer>
      <Button variant="secondary" onClick={onCancelar}>
        {textoCancelar}
      </Button>
      <Button variant="danger" onClick={onAceptar}>
        {textoConfirmar}
      </Button>
    </Modal.Footer>
  </Modal>
);

export default MensajeConfirmacion;
