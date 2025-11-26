import { createContext, useState, useEffect } from "react";
import ApiClient from "../services/ApiClient";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) ApiClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }, []);

  const login = (access, refresh) => {
    localStorage.setItem("token", access);
    localStorage.setItem("refreshToken", refresh);
    ApiClient.defaults.headers.common["Authorization"] = `Bearer ${access}`;
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("usuarioId");
    delete ApiClient.defaults.headers.common["Authorization"];
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
