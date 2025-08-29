import React from 'react';
import { Modal, Button } from 'react-bootstrap';

const CustomModal = ({ 
  show, 
  onHide, 
  title, 
  children, 
  size = 'md',
  showFooter = true,
  onSave,
  onCancel,
  saveText = 'Save',
  cancelText = 'Cancel'
}) => {
  return (
    <Modal show={show} onHide={onHide} size={size} centered>
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>{children}</Modal.Body>
      {showFooter && (
        <Modal.Footer>
          <Button variant="secondary" onClick={onCancel || onHide}>
            {cancelText}
          </Button>
          {onSave && (
            <Button variant="primary" onClick={onSave}>
              {saveText}
            </Button>
          )}
        </Modal.Footer>
      )}
    </Modal>
  );
};

export default CustomModal;