import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";


function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    const fetchTasks = async () => {
      const res = await api.get("/tasks");
      setTasks(res.data);
    };
    fetchTasks();
  }, []);

  const addTask = async (taskData) => {
    if (editingTask) {
      const res = await api.put(`/tasks/${editingTask._id}`, taskData);
      setTasks(tasks.map((t) => (t._id === editingTask._id ? res.data : t)));
      setEditingTask(null);
    } else {
      const res = await api.post("/tasks", taskData);
      setTasks([...tasks, res.data]);
    }
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    setTasks(tasks.filter((t) => t._id !== id));
  };

  const toggleTask = async (id) => {
    const task = tasks.find((t) => t._id === id);
    const res = await api.put(`/tasks/${id}`, { ...task, completed: !task.completed });
    setTasks(tasks.map((t) => (t._id === id ? res.data : t)));
  };

  return (
    <div className="dashboard-container">
        <div className="shape shape1"></div>
  <div className="shape shape2"></div>
  <div className="shape shape3"></div>
      <header className="dashboard-header">
        <h1 className="welcome-text">
          👋 Welcome, <span className="username">{user.username}</span>
        </h1>
        <button className="logout-btn" onClick={logout}>Logout</button>
      </header>

      <div className="task-section">
        <TaskForm onSubmit={addTask} editingTask={editingTask} />
        <TaskList
          tasks={tasks}
          onDelete={deleteTask}
          onToggle={toggleTask}
          onEdit={setEditingTask}
        />
      </div>
    </div>
  );
}

export default Dashboard;
