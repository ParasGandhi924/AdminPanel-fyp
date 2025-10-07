import React, { useState } from "react";
import '../styles/LoginPage.css'


function LoginPage({ onLogin }) {
  const [adminId, setAdminId] = useState("");
  const [adminPass, setAdminPass] = useState("");
  const [error, setError] = useState("");

  // Dummy credentials
  const ADMIN_ID = "diksha";
  const ADMIN_PASS = "1";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (adminId === ADMIN_ID && adminPass === ADMIN_PASS) {
      onLogin(); // call parent function to show admin panel
    } else {
      setError("Incorrect credentials. Please try again.");
    }
  };

  return (
    <div className="login-container">
      <h1>Login to Admin Panel</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Login ID"
          value={adminId}
          id="ID"
          onChange={(e) => setAdminId(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={adminPass}
          id="pass"
          onChange={(e) => setAdminPass(e.target.value)}
          required
        />
        {error && <p className="error">{error}</p>}
        <button type="submit" className="btn">Submit</button>
      </form>
    </div>
  );
}

export default LoginPage;
