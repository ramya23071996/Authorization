import React from "react";

export default function WelcomePage({ username, onLogout }) {
  return (
    <div className="welcome-container">
      <h1>Welcome, <span className="username">{username}</span>!</h1>
      <p>You have successfully logged in.</p>
      <button className="logout-btn" onClick={onLogout}>Logout</button>
    </div>
  );
}
