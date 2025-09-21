import React, { useState } from "react";
import "./styles.css";

function LoginForm({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // For demo: consider login successful if email and password are non-empty
    if (email && password) {
      onLoginSuccess(email);
    } else {
      alert("Please enter email and password");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="login-email">E-mail Id</label>
      <input
        id="login-email"
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <label htmlFor="login-password">Password</label>
      <input
        id="login-password"
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <div className="password-reset">
        <a href="#forgot">Forgot Your Password?</a>
      </div>

      <button type="submit" className="submit-btn">Login</button>
    </form>
  );
}

function RegisterForm({ onRegisterSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    password: "",
    confirm: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirm) {
      alert("Password and Confirm Password must match");
      return;
    }
    if (!formData.email || !formData.name || !formData.password) {
      alert("Please fill all required fields");
      return;
    }
    alert(`Registering user: ${formData.name}`);
    onRegisterSuccess();
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input
        id="name"
        name="name"
        type="text"
        placeholder="Enter your name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <label htmlFor="mobile">Mobile No</label>
      <input
        id="mobile"
        name="mobile"
        type="text"
        placeholder="Enter your mobile number"
        value={formData.mobile}
        onChange={handleChange}
      />

      <label htmlFor="email-register">E-mail Id</label>
      <input
        id="email-register"
        name="email"
        type="email"
        placeholder="Enter your email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <label htmlFor="password-register">Password</label>
      <input
        id="password-register"
        name="password"
        type="password"
        placeholder="Create a password"
        value={formData.password}
        onChange={handleChange}
        required
      />

      <label htmlFor="confirm">Confirm Password</label>
      <input
        id="confirm"
        name="confirm"
        type="password"
        placeholder="Confirm your password"
        value={formData.confirm}
        onChange={handleChange}
        required
      />

      <button type="submit" className="submit-btn">Register</button>
    </form>
  );
}

function WelcomePage({ username, onLogout }) {
  return (
    <div className="welcome-container">
      <h1>Welcome, <span className="username">{username}</span>!</h1>
      <p>You have successfully logged in.</p>
      <button className="logout-btn" onClick={onLogout}>Logout</button>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="container">
      <div className="card">
        {!user ? (
          <>
            <div className="tab-buttons">
              <button
                className={showLogin ? "tab active" : "tab"}
                onClick={() => setShowLogin(true)}
              >
                Login
              </button>
              <button
                className={!showLogin ? "tab active" : "tab"}
                onClick={() => setShowLogin(false)}
              >
                Register
              </button>
            </div>

            {showLogin ? (
              <LoginForm onLoginSuccess={setUser} />
            ) : (
              <RegisterForm onRegisterSuccess={() => setShowLogin(true)} />
            )}
          </>
        ) : (
          <WelcomePage username={user} onLogout={() => setUser(null)} />
        )}
      </div>
    </div>
  );
}
