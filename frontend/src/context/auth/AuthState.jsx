import AuthContext from "./AuthContext";
import { useState, useCallback } from "react";

const AuthState = (props) => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token")
  );

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

  const dologin = useCallback(async (account) => {
    try {
      const response = await fetch(`${API_URL}/api/user/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(account),
      });

      const result = await response.json();

      if (result.success) {
        localStorage.setItem("token", result.token);
        setIsAuthenticated(true);
        return { success: true };
      } else {
        return { success: false, error: result.error };
      }
    } catch {
      return {
        success: false,
        error: "Something went wrong. Try again.",
      };
    }
  }, [API_URL]);

  const dosignup = useCallback(async (account) => {
    try {
      const response = await fetch(`${API_URL}/api/user/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(account),
      });

      const result = await response.json();

      if (result.success) {
        localStorage.setItem("token", result.token);
        setIsAuthenticated(true);
        return { success: true };
      } else {
        return { success: false, error: result.error };
      }
    } catch {
      return {
        success: false,
        error: "Something went wrong. Try again.",
      };
    }
  }, [API_URL]);

  const dologout = useCallback(() => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
  }, []);

  const getuser = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return null;

      const response = await fetch(`${API_URL}/api/user/getuser`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();
      if (result.success && result.userdata) {
        return result.userdata.name;
      }
      return null;
    } catch {
      return null;
    }
  }, [API_URL]);

  return (
    <AuthContext.Provider
      value={{
        dologin,
        dosignup,
        dologout,
        getuser,
        isAuthenticated,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
};

export default AuthState;