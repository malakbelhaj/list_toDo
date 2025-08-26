import { useState } from "react";
import Modal from "react-modal";
import { useDispatch } from "react-redux";
import { editTask } from "../Redux/actions";

const EditTask = ({id, description}) => {
  const [modalIsOpen, setIsOpen] = useState(false);
  const [newDesc, setNew] = useState(description)

  const dispatch = useDispatch()

  function toggleModal() {
    setIsOpen(!modalIsOpen);
  }

  const handleEdit = () => {
    dispatch(editTask(id, newDesc))
    toggleModal()
  }

  return (
    <>
      <button onClick={toggleModal}>Edit</button>
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={toggleModal}
      >
        <button onClick={toggleModal}>close</button>
        <form>
          <input
            type="text"
            placeholder="Type a task here"
            onChange={(e) => setNew(e.target.value)}
            value={newDesc}
          />
          <button onClick={handleEdit}>Edit</button>
        </form>
      </Modal>
    </>
  );
};

export default EditTask;
