import React from "react";
import API from "../services/api";

function TaskCard({ task, fetchTasks }) {
  const deleteTask = async () => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await API.delete(`/tasks/${task._id}`);
      fetchTasks();
    } catch (error) {
      console.error(error);
      alert("Failed to delete task.");
    }
  };

  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body">
        <h4>{task.title}</h4>

        <p>{task.description}</p>

        <p>
          <strong>Status:</strong> {task.status}
        </p>

        <p>
          <strong>Priority:</strong> {task.priority}
        </p>

        <p>
          <strong>Due Date:</strong>{" "}
          {new Date(task.dueDate).toLocaleDateString()}
        </p>

        <button
          className="btn btn-danger"
          onClick={deleteTask}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;