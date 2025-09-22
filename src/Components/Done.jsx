import React from "react";
import "../App.css";
import Tasks from "./Tasks";
import { useDroppable } from "@dnd-kit/core";
import TaskContext from "../Contexts/TaskContext";
import { useContext } from "react";

export default function Done() {
  const { setNodeRef } = useDroppable({
    id: "done",
  });

  const { tasks, setTasks } = useContext(TaskContext);

  const doneTasks = tasks.filter((task) => task.status === "done");

      const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div ref={setNodeRef} className="Done-column">
      {doneTasks.map((task) => (
        <Tasks key={task.id} {...task} onDelete={handleDeleteTask} />
      ))}
    </div>
  );
}
