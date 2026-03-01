import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // ✅ Load users from localStorage (or default users)
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("users");
    return savedUsers
      ? JSON.parse(savedUsers)
      : [
          {
            username: "student1",
            email: "student@gmail.com",
            password: "Password@123",
            role: "student",
            name: "Sai Student",
          },
          {
            username: "teacher1",
            email: "teacher@gmail.com",
            password: "Password@123",
            role: "teacher",
            name: "Ravi Teacher",
          },
          {
            username: "admin1",
            email: "admin@gmail.com",
            password: "Password@123",
            role: "admin",
            name: "Admin User",
          },
        ];
  });

  // ✅ Save users whenever changed
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  // ✅ Restore logged-in user after refresh
  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // ✅ REGISTER
  const register = (name, email, password, role) => {
    const exists = users.find((u) => u.email === email);
    if (exists) return false;

    const newUser = {
      username: email,
      email,
      password,
      role,
      name,
    };

    setUsers((prev) => [...prev, newUser]);
    return true;
  };

  // ✅ LOGIN
  const login = (identifier, password) => {
    const foundUser = users.find(
      (u) =>
        (u.email === identifier || u.username === identifier) &&
        u.password === password
    );

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("currentUser", JSON.stringify(foundUser));
      return foundUser.role;
    }

    return null;
  };

  // ✅ LOGOUT
  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);