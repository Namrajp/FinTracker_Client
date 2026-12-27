import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { useUser } from '../context/UserContext';

export const CustomModel = ({ children }) =>  {

    const { show, handleClose, handleShow } = useUser()

  return (
      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Modal title</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            { children }
        </Modal.Body>
      </Modal>

  );
}

