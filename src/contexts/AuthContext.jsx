import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export function AuthProvider({ children }) {
  // State for authentication
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");

  const login = async (userEmail, password) => {
    try {
      const options = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: userEmail, password }),
        credentials: "include",
      };

      const res = await fetch("/api/users/logon", options);
      const data = await res.json();

      if (res.status === 200 && data.email && data.csrfToken) {
        // Success: Update state
        setEmail(data.email);
        setToken(data.csrfToken);
        return { success: true };
      } else {
        // Failure: Return error
        return {
          success: false,
          error: "Login failed. Check your email and password and try again.",
        };
      }
    } catch {
      return {
        success: false,
        error: "Could not reach the server. Please try again.",
      };
    }
  };

  const logout = async () => {
    if (!token) {
      setEmail("");
      setToken("");
      return {
        success: true,
      };
    }
    try {
      const options = {
        method: "POST",
        headers: { "X-CSRF-TOKEN": token },
        credentials: "include",
      };
      const res = await fetch("/api/users/logoff", options);
      if (!res.ok) {
        throw new Error(`Logoff failed ${res.status}`);
      }
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setEmail("");
      setToken("");
    }
  };

  
  const value = {
    email,
    token,
    isAuthenticated: !!token,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}