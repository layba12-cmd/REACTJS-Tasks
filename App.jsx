import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [task, setTask] = useState("");

  const [time, setTime] = useState(new Date());

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Save tasks whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Update browser tab title
  useEffect(() => {
    document.title = "My Study Planner";
  }, []);

  // Add new task
  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, {
        id: Date.now(),
        name: task,
        completed: false
      }]);

      setTask("");
    }
  };

  // Complete task
  const completeTask = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  return (
    <div className="container">

      <h1>My Study Planner</h1>

      <p className="welcome">
        Welcome! Stay organized and complete your goals.
      </p>

      <div className="time-box">
        <h3>Current Date & Time</h3>
        <p>{time.toLocaleDateString()}</p>
        <h2>{time.toLocaleTimeString()}</h2>
      </div>

      <div className="task-box">

        <h2>My Study Tasks</h2>

        <div className="input-box">
          <input
            type="text"
            placeholder="Enter your study task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button onClick={addTask}>
            Add Task
          </button>
        </div>

        <h3>Total Tasks: {tasks.length}</h3>

        <h3>
          Completed Tasks: {
            tasks.filter((item) => item.completed).length
          }
        </h3>

        {tasks.length === 0 ? (
          <p>No tasks added yet!</p>
        ) : (
          tasks.map((item) => (
            <div className="task-item" key={item.id}>

              <span
                style={{
                  textDecoration: item.completed
                    ? "line-through"
                    : "none"
                }}
              >
                {item.name}
              </span>

              <div>
                <button onClick={() => completeTask(item.id)}>
                  {item.completed ? "Undo" : "Complete"}
                </button>

                <button
                  className="delete"
                  onClick={() => deleteTask(item.id)}
                >
                  Delete
                </button>
              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default App;
