const store = require('../config/store');
const { ApiError } = require('../utils/http');

// Products are persisted in the JSON store (data/db.json), the same
// persistence layer used by users, categories and orders.

function parseBoolean(value, fallback) {
  if (value === undefined || value === null || value === '') return fallback;
  if (typeof value === 'boolean') return value;
  return ['true', '1', 'yes'].includes(String(value).toLowerCase());
}

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeProductInput(body, existing = {}) {
  const result = { ...existing };

  if (body.name !== undefined) {
    const name = String(body.name).trim();
    if (!name) throw new ApiError(400, 'Product name is required');
    result.name = name;
  }
  if (body.category !== undefined) {
    const category = String(body.category).trim();
    if (!category) throw new ApiError(400, 'Category is required');
    result.category = category;
  }
  if (body.description !== undefined) result.description = String(body.description).trim();
  if (body.imageUrl !== undefined) result.imageUrl = String(body.imageUrl).trim();
  if (body.image !== undefined) result.imageUrl = String(body.image).trim();

  if (body.price !== undefined) {
    const price = Number(body.price);
    if (Number.isNaN(price) || price < 0) throw new ApiError(400, 'Price must be a non-negative number');
    result.price = price;
  }
  if (body.stock !== undefined) {
    const stock = Number(body.stock);
    if (Number.isNaN(stock) || stock < 0) throw new ApiError(400, 'Stock must be a non-negative number');
    result.stock = stock;
  }

  if (body.available !== undefined) result.available = parseBoolean(body.available, true);
  if (body.featured !== undefined) result.featured = parseBoolean(body.featured, false);

  return result;
}

// GET /api/v1/products
function getProducts(req, query = {}) {
  let products = store.findAll('products');

  if (query.category) {
    const category = String(query.category).toLowerCase();
    products = products.filter((p) => p.category.toLowerCase() === category);
  }
  if (query.featured !== undefined && query.featured !== '') {
    const featured = parseBoolean(query.featured, false);
    products = products.filter((p) => Boolean(p.featured) === featured);
  }
  if (query.search) {
    const pattern = new RegExp(escapeRegex(String(query.search)), 'i');
    products = products.filter(
      (p) => pattern.test(p.name) || pattern.test(p.description || '')
    );
  }

  return [...products].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
}

// GET /api/v1/products/:id
function getProductById(req, params) {
  const product = store.findById('products', params.id);
  if (!product) throw new ApiError(404, 'Product not found');
  return product;
}

// POST /api/v1/products
function createProduct(req, body) {
  if (!body.name || !String(body.name).trim()) throw new ApiError(400, 'Product name is required');
  if (!body.category || !String(body.category).trim()) throw new ApiError(400, 'Category is required');
  if (body.price === undefined) throw new ApiError(400, 'Price is required');

  return store.insert('products', normalizeProductInput(body, {
    name: '',
    category: '',
    description: '',
    price: 0,
    stock: 0,
    available: true,
    featured: false,
    imageUrl: '',
  }));
}

// PUT /api/v1/products/:id
function updateProduct(req, params, body) {
  const existing = store.findById('products', params.id);
  if (!existing) throw new ApiError(404, 'Product not found');

  const patch = normalizeProductInput(body, {});
  return store.update('products', params.id, patch);
}

// DELETE /api/v1/products/:id
function deleteProduct(req, params) {
  const existing = store.findById('products', params.id);
  if (!existing) throw new ApiError(404, 'Product not found');

  store.remove('products', params.id);
  return { id: Number(params.id) };
}

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
