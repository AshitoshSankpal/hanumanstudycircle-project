import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Register() {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const { register } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    register(credentials);
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg" style={{ width: "400px" }}>
        <div className="card-body">
          <h3 className="card-title text-center mb-4">📝 Register Admin</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email"
                value={credentials.email}
                onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter password"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="btn btn-success w-100">Register</button>
          </form>
          <div className="text-center mt-3">
            <Link to="/login" className="btn btn-link">Already have an account? Login</Link>
          </div>
        </div>
        <div className="card-footer text-center">
          <small className="text-muted">© 2026 Hanuman Study Circle</small>
        </div>
      </div>
    </div>
  );
}