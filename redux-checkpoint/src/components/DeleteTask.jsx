import React, { useState } from 'react'
import { Button, Modal } from 'react-bootstrap'
import { RiDeleteBin6Fill } from 'react-icons/ri';
import { useDispatch } from 'react-redux';
import { delete_task } from '../JS/Actions';

const DeleteTask = () => {
    const dispatch = useDispatch()
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
  return (
    <>
      <Button variant="outline-danger" onClick={handleShow}>
        <RiDeleteBin6Fill />
      </Button>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Deleting Task</Modal.Title>
        </Modal.Header>
        <Modal.Body> you are about to delete this task!</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="danger" onClick={()=> dispatch(delete_task(task.id))}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default DeleteTask