import React from "react";
import TaskCard from "./TaskCard";

function TaskList({ tasks, fetchTasks }) {
  if (tasks.length === 0) {
    return <p>No tasks available.</p>;
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          fetchTasks={fetchTasks}
        />
      ))}
    </div>
  );
}

export default TaskList;