import { useState } from "react";

const MOCK_ADMIN_PASSWORD = "admin123";

const AdminAuth = ({ isAdminAuthenticated, onLoginSuccess, onLogout }) => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (password === MOCK_ADMIN_PASSWORD) {
      setError("");
      onLoginSuccess();
      setPassword("");
      return;
    }
    setError("Invalid admin password. Use admin123");
  };

  if (isAdminAuthenticated) {
    return (
      <div className="admin-header">
        <p className="message success">Admin authenticated</p>
        <button type="button" onClick={onLogout}>
          Logout Admin
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="admin-auth">
      <label>
        Admin Password
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter admin password"
        />
      </label>
      <button type="submit">Login as Admin</button>
      {error && <p className="message error">{error}</p>}
    </form>
  );
};

export default AdminAuth;
