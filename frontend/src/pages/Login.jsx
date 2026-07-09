import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import "../styles/Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const loginUser = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("login/", {
        username,
        password,
      });

      localStorage.setItem("access", response.data.access);
      localStorage.setItem("refresh", response.data.refresh);

      alert("Login Successful");
      navigate("/dashboard");
    } catch (error) {
      console.log(error.response?.data);
      alert("Invalid Username or Password");
    }
  };

  return (
    <div className="login-page">

      {/* Header */}
      <div className="login-header">
        <h1>JALA Academy</h1>

        <h3>Use the below details to login</h3>

        <p>Email : training@jalaacademy1.com</p>
        <p>Password : jobprogram</p>

        <div className="yellow-box">
          Learn everything on Real-Time Scenarios. FREE for all.
        </div>
      </div>

      {/* Login Card */}
      <div className="login-card">

        <h2>Sign in</h2>

        <form onSubmit={loginUser}>

          <div className="input-group">
            <input
              type="text"
              placeholder="Email or Mobile No"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="remember-row">

            <div className="remember-left">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember Me</label>
            </div>

            <button type="submit" className="login-btn">
              Sign In
            </button>

          </div>

          <div className="or">- OR -</div>

          <button type="button" className="forgot-btn">
            Forgot Password
          </button>

          <div className="admin-login">
            <a href="/">Admin Login</a>
          </div>

        </form>

      </div>

    </div>
  );
}

export default Login;