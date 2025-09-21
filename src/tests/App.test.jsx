import { render, screen, fireEvent } from "@testing-library/react";
import App from "../App";
import { resetUsers } from "../utils/userService";

beforeEach(() => {
  resetUsers();
});

test("User can register then login successfully", () => {
  render(<App />);
  
  // Register form inputs
  fireEvent.change(screen.getByLabelText("username"), { target: { value: "testuser" } });
  fireEvent.change(screen.getByLabelText("password"), { target: { value: "testpass" } });
  fireEvent.click(screen.getByText("Register"));

  expect(screen.getByText(/registered successfully/i)).toBeInTheDocument();

  // After registration, login form should appear
  fireEvent.change(screen.getByLabelText("username"), { target: { value: "testuser" } });
  fireEvent.change(screen.getByLabelText("password"), { target: { value: "testpass" } });
  fireEvent.click(screen.getByText("Login"));
  
  expect(screen.getByText(/welcome, testuser/i)).toBeInTheDocument();
});

test("Unregistered user cannot login", () => {
  render(<App />);
  // Switch to login form
  fireEvent.change(screen.getByLabelText("username"), { target: { value: "unknown" } });
  fireEvent.change(screen.getByLabelText("password"), { target: { value: "pass" } });
  fireEvent.click(screen.getByText("Login"));

  expect(screen.getByText(/invalid credentials/i)).toBeInTheDocument();
});
