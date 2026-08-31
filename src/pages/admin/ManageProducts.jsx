import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { USER_ROLES } from "../../utils/constants";
import { formatCurrency } from "../../utils/formatCurrency";
import productApi from "../../api/productApi";
import categories from "../../data/categories";
import PageHeader from "../../components/common/PageHeader";
import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";

export default function ManageProducts() {
  const { user } = useAuth();
  const isSuperAdmin = user?.role === USER_ROLES.SUPER_ADMIN;

  const [products, setProducts] = useState([]);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await productApi.getProducts();
      setProducts(data);
    } catch {
      setError("Unable to load products. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    try {
      await productApi.deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert(err.message || "Failed to delete product");
    } finally {
      setDeleteConfirm(null);
    }
  };

  const getCategoryName = (catId) =>
    categories.find((c) => c.id === catId || c.name === catId)?.name || catId;

  return (
    <div>
      <PageHeader title="Manage Products" subtitle="View, add, and manage your product catalog" />

      <div className="container-custom py-8 sm:py-12">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-brand-gray">{products.length} products</p>
          <Link to="/admin/products/new" className="btn-primary text-sm">
            Add Product
          </Link>
        </div>

        {loading ? (
          <Loader message="Loading products..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={fetchProducts} />
        ) : (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-brand-gray border-b border-gray-100 bg-brand-bg">
                  <th className="px-5 py-3 font-medium">Product</th>
                  <th className="px-5 py-3 font-medium">Category</th>
                  <th className="px-5 py-3 font-medium">Price</th>
                  <th className="px-5 py-3 font-medium">Stock</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.imageUrl || product.image}
                          alt={product.name}
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                        <span className="font-medium text-brand-brown">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-brand-gray">{getCategoryName(product.category)}</td>
                    <td className="px-5 py-3 text-brand-brown font-medium">{formatCurrency(product.price)}</td>
                    <td className="px-5 py-3 text-brand-gray">{product.stock}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          (product.available ?? product.inStock)
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {(product.available ?? product.inStock) ? "In Stock" : "Out of Stock"}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/admin/products/${product.id}/edit`}
                          className="text-xs text-brand-gold hover:underline font-medium"
                        >
                          Edit
                        </Link>
                        {isSuperAdmin && (
                          <button
                            onClick={() => setDeleteConfirm(product.id)}
                            className="text-xs text-red-500 hover:underline font-medium"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDeleteConfirm(null)} />
          <div className="relative bg-white rounded-xl p-6 max-w-sm w-full shadow-lg">
            <h3 className="text-lg font-semibold text-brand-brown mb-2">Delete Product</h3>
            <p className="text-sm text-brand-gray mb-6">
              Are you sure you want to delete this product? This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="btn-outline text-sm !px-4 !py-2"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="btn-primary bg-red-600 hover:bg-red-700 text-sm !px-4 !py-2"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
