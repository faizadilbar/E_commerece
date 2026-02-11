import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login({ setUserName }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(""); // <-- for success/error message
  const navigate = useNavigate();

 const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });

    // Store user info
    localStorage.setItem("userId", res.data.userId);
    localStorage.setItem("userName", res.data.name);
    localStorage.setItem("userEmail", email); // <-- store email

    if (setUserName) setUserName(res.data.name);
    setMessage(res.data.message);
    


    setTimeout(() => navigate("/dashboard"), 1500);
  } catch (err) {
    setMessage(err.response?.data?.message || "Server error");
  }
};

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Login</h1>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Login</button>
      </form>

      {/* Display success or error message */}
      {message && <p style={{ color: "#0f0", fontWeight: "bold", marginTop: "10px" }}>{message}</p>}

      <p style={styles.registerText}>
        Don't have an account?{" "}
        <Link to="/register">
          <button style={styles.registerButton}>Register</button>
        </Link>
      </p>
    </div>
  );
}

// styles remain the same
const styles = {
  container: {
    maxWidth: "400px",
    margin: "100px auto",
    padding: "30px",
    backgroundColor: "#111",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 0 20px #00ffff, 0 0 40px #00ffff, 0 0 60px #00ffff",
    color: "#00ffff",
    fontFamily: "'Arial', sans-serif",
  },
  header: {
    fontSize: "2rem",
    marginBottom: "20px",
    textShadow: "0 0 10px #00ffff, 0 0 20px #00ffff",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "2px solid #00ffff",
    backgroundColor: "#111",
    color: "#00ffff",
    fontSize: "1rem",
    textAlign: "center",
    outline: "none",
    boxShadow: "0 0 10px #00ffff",
  },
  button: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#00ffff",
    color: "#111",
    fontSize: "1rem",
    fontWeight: "bold",
    cursor: "pointer",
    textShadow: "0 0 5px #00ffff",
    boxShadow: "0 0 20px #00ffff",
    transition: "0.3s",
  },
  registerText: {
    marginTop: "20px",
    fontSize: "0.9rem",
    color: "#00ffff",
  },
  registerButton: {
    padding: "8px 15px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#ff00ff",
    color: "#111",
    cursor: "pointer",
    marginLeft: "5px",
    boxShadow: "0 0 10px #ff00ff",
  },
};

export default Login;
