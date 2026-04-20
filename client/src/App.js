import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);

  // Fetch tasks
  useEffect(() => {
    fetch("http://localhost:5000/api/tasks")
      .then(res => res.json())
      .then(data => setTasks(data));
  }, []);

  // Add or Update task
  const handleSubmit = async () => {
    if (!title.trim()) return alert("Enter task");

    if (editId) {
      // Update
      const res = await fetch(`http://localhost:5000/api/tasks/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title })
      });

      const updated = await res.json();

      setTasks(tasks.map(t => (t._id === editId ? updated : t)));
      setEditId(null);
    } else {
      // Add
      const res = await fetch("http://localhost:5000/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title })
      });

      const newTask = await res.json();
      setTasks([...tasks, newTask]);
    }

    setTitle("");
  };

  // Delete
  const deleteTask = async (id) => {
    await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "DELETE"
    });

    setTasks(tasks.filter(task => task._id !== id));
  };

  // Edit click
  const editTask = (task) => {
    setTitle(task.title);
    setEditId(task._id);
  };

  // Toggle complete
  const toggleComplete = async (task) => {
  const res = await fetch(`http://localhost:5000/api/tasks/${task._id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      completed: !task.completed
    })
  });

  const updated = await res.json();

  setTasks(tasks.map(t => (t._id === task._id ? updated : t)));
};
  return (
    <div className="container">
      <h1>Welcome To Task Manager📝</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={handleSubmit}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <ul className="task-list">
        {tasks.map(task => (
          <li key={task._id} className="task-item">
            <span
              onClick={() => toggleComplete(task)}
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                cursor: "pointer"
              }}
            >
              {task.title}
            </span>

            <div>
              <button onClick={() => editTask(task)}>✏️</button>
              <button className="delete" onClick={() => deleteTask(task._id)}>
                ❌
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;