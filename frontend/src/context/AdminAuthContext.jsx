import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api/client";

const AdminAuthContext = createContext(null);
const ADMIN_TOKEN_KEY = "token";

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  const restoreSession = async () => {
    try {
      const result = await api.adminMe();
      setAdmin(result.data || null);
    } catch {
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    restoreSession();
  }, []);

  const login = async (email, password) => {
    const result = await api.adminLogin(email, password);
    setAdmin(result.data || null);
    if (result?.data?.token) {
      localStorage.setItem(ADMIN_TOKEN_KEY, result.data.token);
    }
    return result;
  };

  const logout = async () => {
    try {
      await api.adminLogout();
    } finally {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
      setAdmin(null);
    }
  };

  return (
    <AdminAuthContext.Provider value={{ admin, loading, login, logout, refresh: restoreSession }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error("useAdminAuth must be used within AdminAuthProvider");
  }
  return context;
}
