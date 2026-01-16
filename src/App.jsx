import { useEffect, useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const API = "http://localhost:3000/api/tasks";

  // GET all tasks
  const fetchTasks = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setTasks(data);
  };

  // POST new task
  const addTask = async () => {
    if (!title.trim()) return alert("Vui lòng nhập task!");

    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });

    setTitle("");
    fetchTasks();
  };

  // PUT toggle completed
  const toggleCompleted = async (task) => {
    await fetch(`${API}/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        isCompleted: !task.isCompleted,
      }),
    });

    fetchTasks();
  };

  // DELETE task
  const deleteTask = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });

    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Todo App</h1>

      {/* Input thêm task */}
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Nhập task..."
      />
      <button style={{marginRight:10}} onClick={addTask}>Thêm</button>

      {/* Danh sách tasks */}
      <ul style={{ marginTop: 20 }}>
        {tasks.map((task) => (
          <li key={task.id} style={{ marginBottom: 10 }}>
            <input
              type="checkbox"
              checked={task.isCompleted}
              onChange={() => toggleCompleted(task)}
            />

            <span
              style={{
                marginLeft: 8,
                marginRight: 8,
                textDecoration: task.isCompleted ? "line-through" : "none",
              }}
            >
              {task.title}
            </span>

            {/* Button xóa */}
            <button
              onClick={() => deleteTask(task.id)}
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
