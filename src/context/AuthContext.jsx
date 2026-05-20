import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    if (email === "admin@healthsys.com" && password === "admin123") {
      const userData = { name: "Dr. Alexandra Webb", email, role: "Administrator", avatar: "AW", department: "Administration" };
      setUser(userData);
      return { success: true };
    }
    return { success: false, error: "Invalid credentials. Try admin@healthsys.com / admin123" };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
