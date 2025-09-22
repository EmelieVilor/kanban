import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import Todo from "./Todo";
import Doing from "./Doing";
import Done from "./Done";
import { DndContext } from "@dnd-kit/core";
import TaskContext from "../Contexts/TaskContext";

export default function Board() {
  const { setTasks } = useContext(TaskContext);

  const handleDragEnd = (e) => {
    const { active, over } = e;
    if (!over) return;

    setTasks((prevTasks) => {
      const task = prevTasks.find((t) => t.id === Number(active.id));
      if (task.status === over.id) return prevTasks;
      return prevTasks.map((t) =>
        t.id === task.id ? { ...t, status: over.id } : t
      );
    });
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="Board">
        <div className="todo">
          <NavLink to="/todo">Todo</NavLink>
          <Todo />
        </div>

        <div className="doing">
          <NavLink to="/doing">Doing</NavLink>
          <Doing />
        </div>

        <div className="done">
          <NavLink to="/done">Done</NavLink>
          <Done />
        </div>
      </div>
    </DndContext>
  );
}
