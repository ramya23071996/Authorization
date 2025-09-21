const users = [];

export const registerUser = (email, password, name, mobile) => {
  if (users.find(u => u.email === email)) {
    return { success: false, message: "E-mail already registered" };
  }
  users.push({ email, password, name, mobile });
  return { success: true };
};

export const loginUser = (email, password) => {
  const user = users.find(u => u.email === email && u.password === password);
  return user ? { success: true, name: user.name } : { success: false, message: "Invalid credentials" };
};
