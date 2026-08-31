import { createContext, useState } from "react";
import authApi from "../api/authApi";
import { storage } from "../utils/storage";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => storage.get("user"));

  const login = async (email, password) => {
    try {
      const loggedUser = await authApi.login({ email, password });
      setUser(loggedUser);
      return { success: true };
    } catch (error) {
      const message = error.message || "Invalid email or password";
      return { success: false, message };
    }
  };

  const register = async ({ fullName, email, phone, password }) => {
    try {
      const newUser = await authApi.register({
        fullName,
        email,
        phone,
        password,
      });
      setUser(newUser);
      return { success: true };
    } catch (error) {
      const message =
        error.message || "Registration failed. Please try again.";
      return { success: false, message };
    }
  };

  const logout = () => {
    authApi.logout();
    setUser(null);
  };

  const updateProfile = async (updates) => {
    try {
      const updated = await authApi.updateProfile(updates);
      setUser(updated);
      return { success: true };
    } catch (error) {
      // Keep the UI consistent with a local update if the request fails
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      storage.set("user", updatedUser);
      return {
        success: false,
        message: error.message || "Failed to update profile",
      };
    }
  };

  const value = {
    user,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
