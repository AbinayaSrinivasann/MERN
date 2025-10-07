import React from "react";

function TaskList({ tasks, onDelete, onToggle, onEdit }) {
  return (
    <div>
      <h2>Your Tasks</h2>
      {tasks.length === 0 && <p>No tasks yet!</p>}
      <ul>
        {tasks.map((task) => (
          <li key={task._id}>
            <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>
              {task.title} ({task.category}) - {task.priority} - Due:{" "}
              {new Date(task.dueDate).toLocaleDateString()}
            </span>
            <button onClick={() => onToggle(task._id)}>
              {task.completed ? "Undo" : "Complete"}
            </button>
            <button onClick={() => onEdit(task)}>Edit</button>
            <button onClick={() => onDelete(task._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
