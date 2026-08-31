import api from "./axios";

// Product API — talks to the backend /products endpoints.
// The axios response interceptor already unwraps the backend envelope
// ({ success: true, data: ... }), so each call resolves to the payload
// directly (e.g. an array of products or a single product object).

// Optional params: { category, featured, search }
const getProducts = (params) => api.get("/products", { params });

// Only products flagged as featured (used by the home page).
const getFeaturedProducts = () =>
  api.get("/products", { params: { featured: true } });

const getProductById = (id) => api.get(`/products/${id}`);

const addProduct = (product) => api.post("/products", product);

const updateProduct = (id, updates) => api.put(`/products/${id}`, updates);

const deleteProduct = (id) => api.delete(`/products/${id}`);

export default {
  getProducts,
  getFeaturedProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,
};
