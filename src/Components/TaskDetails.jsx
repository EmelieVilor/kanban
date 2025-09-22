import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

export default function TaskDetails({
  id,
  title,
  description,
  author,
  subject,
  createdAt,
  onClose,
  onDelete,
}) {
  return (
    <div className="TaskDetails">
      <div className="topRow">
        <h3 className="tagg">{subject}</h3>
        <button className="closeBtn2" onClick={onClose}>
          <FontAwesomeIcon icon={faXmark} />
        </button>
      </div>

      <h4>{title}</h4>
      <p>{description}</p>
      <h3>{author}</h3>
      <p>{createdAt}</p>

      <button
        className="deleteBtn"
        onClick={() => {
          onDelete(id);
          onClose();
        }}
      >
        Delete
      </button>
    </div>
  );
}
