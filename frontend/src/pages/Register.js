import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", { name, email, password });
      alert(res.data.message);
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Server error");
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Register</h1>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={styles.input}
        />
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
        <button type="submit" style={styles.registerBtn}>
          Register
        </button>
      </form>
      <p style={styles.loginText}>
        Already have an account?{" "}
        <Link to="/login" style={styles.loginLink}>Login</Link>
      </p>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0f0f1a",
    fontFamily: "Arial",
    color: "#fff",
    padding: "20px"
  },
  header: {
    fontSize: "36px",
    color: "#00ffff",
    textShadow: "0 0 10px #00ffff, 0 0 20px #00ffff",
    marginBottom: "30px"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "300px"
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
  registerBtn: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#00ffff",
    color: "#000",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 0 15px #00ffff",
    marginTop: "10px"
  },
  loginText: {
    marginTop: "20px",
    color: "#00ffff",
    textAlign: "center"
  },
  loginLink: {
    color: "#ff00ff",
    fontWeight: "bold",
    textDecoration: "none",
    textShadow: "0 0 5px #ff00ff"
  }
};

export default Register;
