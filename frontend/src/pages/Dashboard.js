import React, { useState, useEffect } from "react";
import axios from "axios";

function Dashboard() {
  const email = localStorage.getItem("userEmail");

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [showAll, setShowAll] = useState(false); // track mode

  useEffect(() => {
    fetchMyTasks();
  }, []);

  // Fetch user's tasks
  const fetchMyTasks = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/tasks/${email}`);
      setTasks(res.data);
      setShowAll(false); // my tasks mode
    } catch (err) {
      console.log(err);
    }
  };

  // Fetch all tasks
  const fetchAllTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tasks");
      setTasks(res.data);
      setShowAll(true); // all tasks mode
    } catch (err) {
      console.log(err);
    }
  };

  // Add task
  const addTask = async () => {
    if (!taskTitle) return;
    try {
      await axios.post("http://localhost:5000/api/tasks/add", {
        email,
        title: taskTitle,
        description: taskDescription,
      });
      setTaskTitle("");
      setTaskDescription("");
      fetchMyTasks(); // refresh My Tasks
    } catch (err) {
      console.log(err);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);
      fetchMyTasks();
    } catch (err) {
      console.log(err);
    }
  };

  // Update task
  const updateTask = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/tasks/${id}`, {
        title: taskTitle,
        description: taskDescription,
      });
      setEditingId(null);
      setTaskTitle("");
      setTaskDescription("");
      fetchMyTasks();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={styles.layout}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.iconCircle}>👤</div>
        <p style={styles.emailText}>{email}</p>

        <button style={styles.sidebarBtn} onClick={fetchMyTasks}>
          My Tasks
        </button>

        <button style={styles.sidebarBtn} onClick={fetchAllTasks}>
          Show All Tasks
        </button>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        <div style={styles.container}>
          <h2 style={styles.header}>
            {showAll ? "All Tasks" : "My Neon Tasks"}
          </h2>

          {/* Only show add/edit inputs in My Tasks mode */}
          {!showAll && (
            <div style={styles.inputGroup}>
              <input
                type="text"
                placeholder="Enter task title"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                style={styles.input}
              />
              <input
                type="text"
                placeholder="Enter description"
                value={taskDescription}
                onChange={(e) => setTaskDescription(e.target.value)}
                style={styles.input}
              />
              {editingId ? (
                <button
                  style={styles.updateBtn}
                  onClick={() => updateTask(editingId)}
                >
                  Update
                </button>
              ) : (
                <button style={styles.addBtn} onClick={addTask}>
                  Add Task
                </button>
              )}
            </div>
          )}

          <hr style={{ borderColor: "#00ffff" }} />

          {tasks.length === 0 ? (
            <p style={{ color: "#00ffff" }}>No tasks found</p>
          ) : (
            tasks.map((task) => (
              <div key={task._id} style={styles.taskCard}>
                <div>
                  <h3 style={styles.taskTitle}>{task.title}</h3>
                  <p style={styles.taskDesc}>{task.description}</p>
                </div>

                {/* Only show buttons if in My Tasks mode */}
                {!showAll && (
                  <div>
                    <button
                      style={styles.editBtn}
                      onClick={() => {
                        setEditingId(task._id);
                        setTaskTitle(task.title);
                        setTaskDescription(task.description);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      style={styles.deleteBtn}
                      onClick={() => deleteTask(task._id)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
const styles = {
  container: {
    minHeight: "100vh",
    padding: "40px",
    backgroundColor: "#0f0f1a",
    fontFamily: "Arial",
    color: "#fff"
  },

  header: {
    textAlign: "center",
    color: "#00ffff",
    textShadow: "0 0 10px #00ffff, 0 0 20px #00ffff"
  },

  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    maxWidth: "400px",
    margin: "20px auto"
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #00ffff",
    backgroundColor: "#1a1a2e",
    color: "#00ffff",
    outline: "none",
    boxShadow: "0 0 10px #00ffff"
  },

  addBtn: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#00ffff",
    color: "#000",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 0 15px #00ffff"
  },

  updateBtn: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#ff00ff",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 0 15px #ff00ff"
  },

  taskCard: {
    backgroundColor: "#1a1a2e",
    padding: "15px",
    margin: "15px auto",
    borderRadius: "10px",
    maxWidth: "500px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 0 15px #00ffff"
  },

  taskTitle: {
    margin: 0,
    color: "#00ffff",
    textShadow: "0 0 8px #00ffff"
  },

  taskDesc: {
    margin: "5px 0",
    color: "#ccc"
  },

  editBtn: {
    marginRight: "10px",
    padding: "6px 12px",
    backgroundColor: "#ff00ff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    color: "#fff",
    boxShadow: "0 0 10px #ff00ff"
  },

  deleteBtn: {
    padding: "6px 12px",
    backgroundColor: "#ff004c",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    color: "#fff",
    boxShadow: "0 0 10px #ff004c"
  },
  layout: {
  display: "flex",
  minHeight: "100vh"
},

sidebar: {
  width: "220px",
  backgroundColor: "#111122",
  padding: "30px 15px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  boxShadow: "0 0 20px #00ffff"
},

iconCircle: {
  width: "80px",
  height: "80px",
  borderRadius: "50%",
  backgroundColor: "#00ffff",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontSize: "35px",
  color: "#000",
  marginBottom: "20px",
  boxShadow: "0 0 20px #00ffff"
},

emailText: {
  color: "#00ffff",
  textAlign: "center",
  wordBreak: "break-word",
  fontSize: "14px",
  textShadow: "0 0 8px #00ffff"
},

mainContent: {
  flex: 1
},
sidebarBtn: {
  marginTop: "15px",
  padding: "10px",
  width: "100%",
  backgroundColor: "#00ffff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
  boxShadow: "0 0 10px #00ffff"
},


};

export default Dashboard;
