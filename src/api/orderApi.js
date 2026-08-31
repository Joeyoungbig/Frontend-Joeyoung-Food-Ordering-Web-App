import api from "./axios";

// Order API — talks to the backend /orders endpoints.
// The axios response interceptor already unwraps the backend envelope
// ({ success: true, data: ... }), so each call resolves to the payload
// directly.

const getOrders = () => api.get("/orders");

// The backend scopes orders to the logged-in user automatically; managers
// may pass ?userId= to view a specific user's orders.
const getOrdersByUserId = (userId) =>
  api.get("/orders", { params: { userId } });

const getOrderById = (id) => api.get(`/orders/${id}`);

const createOrder = (order) => api.post("/orders", order);

const updateOrderStatus = (id, status) =>
  api.patch(`/orders/${id}/status`, { status });

export default {
  getOrders,
  getOrdersByUserId,
  getOrderById,
  createOrder,
  updateOrderStatus,
};
