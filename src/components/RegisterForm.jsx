import React, { useState } from "react";
import { registerUser } from "../utils/userService";

export default function RegisterForm({ onRegisterSuccess }) {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setMessage("Passwords do not match");
      return;
    }
    if (!form.email || !form.name || !form.password) {
      setMessage("Please fill all fields");
      return;
    }
    const result = registerUser(form.email, form.password, form.name, form.mobile);
    if (result.success) {
      setMessage("Registered! Please login.");
      setTimeout(onRegisterSuccess, 1200);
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
      <label>Name</label>
      <input type="text" placeholder="Enter your name" />
      <label>Mobile No</label>
      <input type="text" placeholder="Enter your mobile number" />
      <label>E-mail Id</label>
      <input type="email" placeholder="Enter your email" />
      <label>Password</label>
      <input type="password" placeholder="Create a password" />
      <label>Confirm Password</label>
      <input type="password" placeholder="Confirm your password" />
      <button class="submit-btn">Register</button>
    </form>
  </div>
</div>

  );
}
