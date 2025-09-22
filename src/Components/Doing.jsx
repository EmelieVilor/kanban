import Tasks from "./Tasks";
import "../App.css";
import { useDroppable } from "@dnd-kit/core";
import { useContext } from "react";
import TaskContext from "../Contexts/TaskContext";

export default function Doing() {
  const { setNodeRef } = useDroppable({
    id: "doing",
  });

  const { tasks, setTasks } = useContext(TaskContext);

  const doingTasks = tasks.filter((task) => task.status === "doing");

    const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div ref={setNodeRef} className="Doing-column">
      {doingTasks.map((task) => (
        <Tasks key={task.id} {...task} onDelete={handleDeleteTask}/>
      ))}
    </div>
  );
}
