import React from "react";
import "../App.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGrip } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { createPortal } from "react-dom";
import TaskDetails from "./TaskDetails";
import { useDraggable } from "@dnd-kit/core";

export default function Tasks({
  id,
  title,
  description,
  author,
  subject,
  createdAt,
  onDelete,
}) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: id.toString(),
  });

  const style = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px,0)`
      : undefined,
  };

  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="Task" ref={setNodeRef} style={style}>
      <h3 className="tagg">{subject}</h3>
      <h4>{title}</h4>
      <h3>{author}</h3>
      <p>{createdAt}</p>

      <div className="bottomBtns">
        <button className="showDet" onClick={() => setShowDetails(true)}>
          Show Details
        </button>
        {showDetails &&
          createPortal(
            <TaskDetails
              id={id}
              title={title}
              description={description}
              author={author}
              subject={subject}
              createdAt={createdAt}
              onClose={() => setShowDetails(false)}
              onDelete={onDelete}
            ></TaskDetails>,
            document.body
          )}

        <span {...listeners} {...attributes} className="dragHandle">
          <FontAwesomeIcon className="moveTask" icon={faGrip} />
        </span>
      </div>
    </div>
  );
}
