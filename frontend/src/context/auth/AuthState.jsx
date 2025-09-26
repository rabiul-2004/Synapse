import AuthContext from "./AuthContext";
import { useState } from "react";

const AuthState = (props) => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token")
  );

  const dologin = async (account) => {
    try {
      const response = await fetch("http://localhost:3000/api/user/login", {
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
    } catch (error) {
      return {
        success: false,
        error: "Something went wrong. Try again.",
        bhul: error,
      };
    }
  };

  const dosignup = async (account) => {
    try {
      const response = await fetch("http://localhost:3000/api/user/signup", {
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
    } catch (error) {
      return {
        success: false,
        error: "Something went wrong. Try again.",
        bhul: error,
      };
    }
  };

  const dologout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
  };

  const getuser = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return null;

      const response = await fetch("http://localhost:3000/api/user/getuser", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token,
        },
      });

      const result = await response.json();
      return result.userdata?.name || null;
    } catch (error) {
      return error;
    }
  };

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
