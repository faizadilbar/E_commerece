import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import registerImg from "../assets/myImage.png";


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
      <div style={styles.left}>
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

      <div style={styles.right}>
        <img src={registerImg} alt="register" style={styles.image} />

      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#0f0f1a",
    fontFamily: "Arial",
    color: "#fff",
    padding: "20px",
    alignItems: "center",
    justifyContent: "center",
    gap: "50px",
    flexWrap: "wrap"
  },

  left: {
    flex: 1,
    minWidth: "300px",
    maxWidth: "400px",
    animation: "slideInLeft 1s ease forwards"
  },

  right: {
    flex: 1,
    minWidth: "300px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    animation: "slideInRight 1s ease forwards"
  },

  header: {
    fontSize: "48px",
    marginBottom: "30px",
    animation: "bounce 2s infinite, colorCycle 5s infinite",
    textShadow: "0 0 10px #00ffff, 0 0 20px #ff00ff, 0 0 30px #00ffff"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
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
    marginTop: "10px",
    transition: "transform 0.3s",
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
  },

  image: {
    width: "100%",
    maxWidth: "400px",
    borderRadius: "20px",
    animation: "floatZoom 4s ease-in-out infinite"
  },

  // CSS Animations
  "@keyframes bounce": {
    "0%, 100%": { transform: "translateY(0)" },
    "50%": { transform: "translateY(-15px)" }
  },

  "@keyframes colorCycle": {
    "0%": { color: "#00ffff" },
    "25%": { color: "#ff00ff" },
    "50%": { color: "#00ff99" },
    "75%": { color: "#ffcc00" },
    "100%": { color: "#00ffff" }
  },

  "@keyframes floatZoom": {
    "0%, 100%": { transform: "translateY(0) scale(1) rotate(0deg)" },
    "50%": { transform: "translateY(-20px) scale(1.05) rotate(5deg)" }
  },

  "@keyframes slideInLeft": {
    "0%": { opacity: 0, transform: "translateX(-100px)" },
    "100%": { opacity: 1, transform: "translateX(0)" }
  },

  "@keyframes slideInRight": {
    "0%": { opacity: 0, transform: "translateX(100px)" },
    "100%": { opacity: 1, transform: "translateX(0)" }
  }
};

export default Register;
