import api from "./axios";

// User API — talks to the backend /users endpoints (super-admin management).
// The axios response interceptor already unwraps the backend envelope
// ({ success: true, data: ... }), so each call resolves to the payload
// directly.

const getUsers = () => api.get("/users");

const addUser = (userData) => api.post("/users", userData);

// Role changes go through the backend's general user update endpoint.
const updateUserRole = (id, role) => api.put(`/users/${id}`, { role });

export default {
  getUsers,
  addUser,
  updateUserRole,
};
