// context/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from "react";
// import api from "../services/api"; 
// ❌ BACKEND API COMMENTED OUT (MOCK MODE ENABLED)

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ==================================================
  // 🔥 MOCK AUTH CHECK (REPLACES /auth/me)
  // ==================================================
  useEffect(() => {
    // ✅ CHANGE ROLE TO TEST ROUTES
    const mockUser = {
      id: 1,
      name: "Mock Admin",
      role: "staff", // 👈 "user" | "staff" | "admin"
    };

    setUser(mockUser);     // simulate logged-in user
    setLoading(false);     // stop loading
  }, []);

  // ==================================================
  // ❌ ORIGINAL BACKEND AUTH CHECK (COMMENTED)
  // ==================================================
  /*
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await api.get("/auth/me");
        setUser(res.data.user);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);
  */

  // ==================================================
  // ✅ MOCK LOGIN
  // ==================================================
  const login = async (email, password) => {
    const mockUser = {
      id: 1,
      name: "Mock User",
      role: email === "staff@gmail.com" ? "admin" : "user",
    };

    setUser(mockUser);
    return { success: true, user: mockUser };
  };

  // ==================================================
  // ❌ ORIGINAL BACKEND LOGIN (COMMENTED)
  // ==================================================
  /*
  const login = async (email, password) => {
    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      setUser(response.data.user);
      return { success: true, user: response.data.user };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Login failed",
      };
    }
  };
  */

  // ==================================================
  // ✅ MOCK REGISTER
  // ==================================================
  const register = async () => {
    return { success: true };
  };

  // ==================================================
  // ❌ ORIGINAL REGISTER (COMMENTED)
  // ==================================================
  /*
  const register = async (userData) => {
    try {
      const response = await api.post("/auth/register", userData);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Registration failed",
      };
    }
  };
  */

  // ==================================================
  // ✅ MOCK LOGOUT
  // ==================================================
  const logout = async () => {
    setUser(null);
    window.location.href = "/login";
  };

  // ==================================================
  // ❌ ORIGINAL LOGOUT (COMMENTED)
  // ==================================================
  /*
  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error("Logout error", error);
    } finally {
      setUser(null);
      window.location.href = "/login";
    }
  };
  */

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
