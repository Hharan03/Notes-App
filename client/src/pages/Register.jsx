import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [toast, setToast] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  };

  const registerUser = async () => {
    if (!name || !email || !password) {
      showToast("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:3001/api/auth/register", {
        name,
        email,
        password,
      });

      showToast("Account created successfully");

      setTimeout(() => {
        navigate("/login");
      }, 800);
    } catch (error) {
      showToast(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="auth-page">
      {toast && <div className="toast">{toast}</div>}

      <div className="auth-card">
        <h1>Register</h1>
        <p className="subtitle">Create your Notes App account</p>

        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

       <div className="password-box">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

          <span
            className="eye-icon"
            onClick={() => setShowPassword(!showPassword)}
          >
           {showPassword ? <FaEyeSlash /> : <FaEye />}
           </span>
        </div>

        <button className="primary-btn auth-btn" onClick={registerUser}>
          Register
        </button>

        <p className="auth-link">
          Already have account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;