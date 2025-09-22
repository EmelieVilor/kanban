import Tasks from "./Tasks";
import "../App.css";
import { useState, useEffect, useContext } from "react";
import CreateTask from "./CreateTask";
import { createPortal } from "react-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import TaskContext from "../Contexts/TaskContext";
import { useDroppable } from "@dnd-kit/core";

export default function Todo() {
  const { tasks, setTasks } = useContext(TaskContext);
  const [showModal, setShowModal] = useState(false);

  const { setNodeRef } = useDroppable({
    id: "todo",
  });

  //spara i Local Storage
  useEffect(() => {
    localStorage.setItem("todoTasks", JSON.stringify(tasks));
  }, [tasks]);

  //skapa ny task
  const handleSaveTask = (newTask) => {
    setTasks([...tasks, { ...newTask, id: Date.now(), status: "todo" }]);
  };

  //ta bort task
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div ref={setNodeRef} className="Todo-column">
      {tasks
        .filter((task) => task.status === "todo")
        .map((task) => (
          <Tasks key={task.id} {...task} onDelete={handleDeleteTask} />
        ))}

      <button onClick={() => setShowModal(true)} className="addTask">
        <FontAwesomeIcon icon={faPlus} /> Create new task
      </button>
      {showModal &&
        createPortal(
          <CreateTask
            onClose={() => setShowModal(false)}
            onSave={handleSaveTask}
          ></CreateTask>,
          document.body
        )}
    </div>
  );
}
