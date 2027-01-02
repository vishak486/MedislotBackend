import { Alert, Button, Modal } from "react-bootstrap";

interface ConfirmModalProps {
  show: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  loading: boolean;
  error: string | null;
  onHide: () => void;
  onConfirm: () => void;
}

const ConfirmModal = ({
  show,
  title,
  message,
  confirmLabel,
  loading,
  error,
  onHide,
  onConfirm,
}: ConfirmModalProps) => (
  <Modal show={show} onHide={onHide} centered>
    <Modal.Header closeButton>
      <Modal.Title>{title}</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      {error && <Alert variant="danger">{error}</Alert>}
      <p className="mb-0">{message}</p>
    </Modal.Body>
    <Modal.Footer>
      <Button variant="outline-secondary" onClick={onHide}>
        Cancel
      </Button>
      <Button variant="danger" onClick={onConfirm} disabled={loading}>
        {loading ? "Please wait..." : confirmLabel}
      </Button>
    </Modal.Footer>
  </Modal>
);

export default ConfirmModal;