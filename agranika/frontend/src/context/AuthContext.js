import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { authApi } from "../api/authApi";
import { validateClientSession, isTokenExpired, clearSecurityCredentials } from "../utils/security";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(() => validateClientSession());
  const [loading, setLoading] = useState(false);

  // Synchronize state with localStorage
  const syncSession = useCallback(() => {
    const current = validateClientSession();
    if (!current.isValid && (localStorage.getItem("token") || localStorage.getItem("lumina_token"))) {
      clearSecurityCredentials();
    }
    setSession(current);
  }, []);

  // Check session validity periodically and on focus / storage events
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (["token", "user", "lumina_token", "lumina_user"].includes(e.key)) {
        syncSession();
      }
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("focus", syncSession);

    // Periodic heartbeat check (every 15 seconds) to catch expired tokens
    const interval = setInterval(() => {
      if (session.isValid) {
        const token = localStorage.getItem("token") || localStorage.getItem("lumina_token");
        if (isTokenExpired(token)) {
          clearSecurityCredentials();
          syncSession();
        }
      }
    }, 15000);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("focus", syncSession);
      clearInterval(interval);
    };
  }, [session.isValid, syncSession]);

  const persistCredentials = (userData, tokenString) => {
    if (userData && tokenString) {
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("lumina_user", JSON.stringify(userData));
      localStorage.setItem("token", tokenString);
      localStorage.setItem("lumina_token", tokenString);
      setSession({
        isValid: true,
        user: userData,
        role: userData.role || "user",
      });
    } else {
      clearSecurityCredentials();
      setSession({
        isValid: false,
        user: null,
        role: null,
        reason: "LOGGED_OUT",
      });
    }
  };

  const login = async (credentials) => {
    setLoading(true);
    try {
      const data = await authApi.login(credentials);
      const userProfile = {
        _id: data._id,
        name: data.name,
        email: data.email,
        phone: data.phone || "",
        role: data.role || "user",
      };
      persistCredentials(userProfile, data.token);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (details) => {
    setLoading(true);
    try {
      const data = await authApi.signup(details);
      if (data.token && data.user) {
        persistCredentials(data.user, data.token);
      }
      return data;
    } finally {
      setLoading(false);
    }
  };

  const logout = useCallback(async () => {
    setLoading(true);
    try {
      await authApi.logout();
    } finally {
      persistCredentials(null, null);
      setLoading(false);
    }
  }, []);

  const value = {
    user: session.user,
    role: session.role,
    token: localStorage.getItem("token") || localStorage.getItem("lumina_token"),
    loading,
    isAuthenticated: session.isValid,
    isAdmin: session.isValid && session.role === "admin",
    validateSession: syncSession,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
