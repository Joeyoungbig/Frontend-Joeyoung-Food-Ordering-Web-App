import api from "./axios";
import { storage } from "../utils/storage";

// Auth API — talks to the backend /auth endpoints (JWT Bearer flow).
// The axios request interceptor automatically attaches the stored token,
// and the response interceptor unwraps the { success, data } envelope.

const TOKEN_KEY = "joeyoung_token";

const extractToken = (data) => data.token ?? data.accessToken ?? null;

const saveSession = (token, user) => {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  if (user) storage.set("user", user);
};

const login = async ({ email, password }) => {
  const data = await api.post("/auth/login", { email, password });
  const token = extractToken(data);
  const user = data.user ?? data;
  saveSession(token, user);
  return user;
};

const register = async ({ fullName, email, phone, password }) => {
  const data = await api.post("/auth/register", { fullName, email, phone, password });
  const token = extractToken(data);
  const user = data.user ?? data;
  saveSession(token, user);
  return user;
};

const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  storage.remove("user");
};

const updateProfile = async (updates) => {
  const user = await api.put("/auth/profile", updates);
  storage.set("user", user);
  return user;
};

export default {
  login,
  register,
  logout,
  updateProfile,
};
