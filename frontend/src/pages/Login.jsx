import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";
import "../styles/usersPage.css";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setLoading(true);
      const response = await API.post("/users/login", formData);
      const { token, user } = response.data;
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      navigate(user.role === "ADMIN" ? "/admin-dashboard" : "/user-dashboard");
    } catch (err) {
      setError(err.response?.data?.msg || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="up-page" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="up-container-narrow" style={{ maxWidth: 400, width: "100%" }}>
        <p className="up-eyebrow">Trailhead</p>
        <h1 className="up-title">Welcome <em>back</em></h1>
        <p className="up-subtitle">Log in to pick up where you left off.</p>

        {error && <p className="up-error">{error}</p>}

        <form className="ap-form" onSubmit={handleSubmit}>
          <div className="ap-field">
            <label htmlFor="email">Email address</label>
            <input
              id="email" type="email" name="email"
              value={formData.email} onChange={handleChange} required
            />
          </div>

          <div className="ap-field">
            <label htmlFor="password">Password</label>
            <input
              id="password" type="password" name="password"
              value={formData.password} onChange={handleChange} required
            />
          </div>

          <button className="up-btn up-btn-primary" type="submit" disabled={loading}>
            {loading ? "Logging in…" : "Log in"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: 20, color: "var(--text-muted)", fontSize: 14 }}>
          Don't have an account? <Link to="/register" style={{ color: "var(--accent)" }}>Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;