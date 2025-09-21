import React, { useState } from "react";
import { loginUser } from "../utils/userService";

export default function LoginForm({ onLoginSuccess }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = loginUser(form.email, form.password);
    if (result.success) {
      onLoginSuccess(result.name || form.email);
    } else {
      setMessage(result.message);
    }
  };

  return (
   <div class="container">
  <div class="card">
    <div class="tab-buttons">
      <button class="tab active">Login</button>
      <button class="tab">Register</button>
    </div>
    <form>
      <label for="login-email">E-mail Id</label>
      <input id="login-email" type="email" placeholder="Enter your e-mail" />

      <label for="login-password">Password</label>
      <input id="login-password" type="password" placeholder="Enter your password" />

      <div class="password-reset"><a href="#">Forgot Your Password?</a></div>

      <button class="submit-btn">Login</button>
    </form>
  </div>
</div>

  );
}
