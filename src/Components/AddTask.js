import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { useDispatch } from "react-redux";
import { addTask } from "../Redux/actions";

const AddTask = () => {
  const [description, setDescription] = useState("");

  const dispatch = useDispatch()

  const handleAdd = () => {
    const newTask = {
      id: uuidv4(),
      description: description,
      isDone: false
    };
    dispatch(addTask(newTask))
    setDescription("")
  };
  return (
    <>
      <input
        type="text"
        placeholder="Type a task here"
        onChange={(e) => setDescription(e.target.value)}
        value={description}
      />
      <button onClick={handleAdd}>Add</button>
    </>
  );
};

export default AddTask;
