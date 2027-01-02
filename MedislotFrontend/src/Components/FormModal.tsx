import type { FormEvent, ReactNode } from "react";
import { Alert, Button, Form, Modal } from "react-bootstrap";

interface FormModalProps {
  show: boolean;
  title: string;
  submitLabel: string;
  saving: boolean;
  error: string | null;
  onHide: () => void;
  onSubmit: () => void;
  children: ReactNode;
}

const FormModal = ({
  show,
  title,
  submitLabel,
  saving,
  error,
  onHide,
  onSubmit,
  children,
}: FormModalProps) => {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>{title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          {children}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={onHide}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={saving}>
            {saving ? "Saving..." : submitLabel}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default FormModal;