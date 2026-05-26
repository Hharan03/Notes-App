import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa"
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [toast, setToast] = useState("");
  const [showPassword, setShowPassword] = useState(false); //for password  hide/show icon

  const navigate = useNavigate();

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  };

  const loginUser = async () => {
    if (!email || !password) {
      showToast("Please enter email and password");
      return;
    }

    try {
      const res = await axios.post("http://localhost:3001/api/auth/login", {
        email,
        password,
      });

      //session timout
      sessionStorage.setItem("token", res.data.token);
      sessionStorage.setItem("user", JSON.stringify(res.data.user));

      showToast("Login successful");

      setTimeout(() => {
        navigate("/");
        window.location.reload();
      }, 700);
    } catch (error) {
      showToast(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-page">
      {toast && <div className="toast">{toast}</div>}

      <div className="auth-card">
        <h1>Login</h1>
        <p className="subtitle">Welcome back to Notes App</p>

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

        <button className="primary-btn auth-btn" onClick={loginUser}>
          Login
        </button>

        <p className="auth-link">
          New user? <Link to="/register">Create account</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;