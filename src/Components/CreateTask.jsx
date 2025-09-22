import React from "react";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

export default function CreateTask({ onClose, onSave }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [author, setAuthor] = useState("");
  const [subject, setSubject] = useState("Design");

  function getTaskValues(e) {
    e.preventDefault();
    const taskData = {
      id: Date.now(),
      title: title || "No Title",
      description: description || "No Description",
      author: author || "No Author",
      subject,
      createdAt: new Date().toISOString().split("T")[0],
      status: "todo",
    };

    onSave(taskData);
    onClose();
  }

  return (
    <div className="CreateTask">
      <button className="closeBtn" onClick={onClose}>
        <FontAwesomeIcon icon={faXmark} />
      </button>
      <h2>Create new task</h2>

      <form id="createTaskForm" onSubmit={getTaskValues}>
        <input
          type="text"
          placeholder="Title"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="textarea"
          placeholder="Description"
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="textarea"
          placeholder="Author"
          id="title"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <label htmlFor="selectSubj">Select Subject:</label>
        <select
          name="selectSubj"
          id="selectSubj"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        >
          <option value="Design">Design</option>
          <option value="Dev">Dev</option>
          <option value="BugFix">Bug fix</option>
          <option value="Research">Research</option>
          <option value="Meeting">Meeting</option>
          <option value="Documentation">Documentation</option>
        </select>
        <p>Created @ {new Date().toISOString().split("T")[0]}</p>
        <button id="submitBtn" type="submit">
          Save Task
        </button>
      </form>
    </div>
  );
}
