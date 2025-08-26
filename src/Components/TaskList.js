import { useSelector } from "react-redux";
import Task from "./Task";

const TaskList = () => {
  const myTasks = useSelector((state) => state.tasks);

  return (
    <>{myTasks.length && myTasks.map((el) => <Task {...el} key={el.id} />)}</>
  );
};

export default TaskList;
