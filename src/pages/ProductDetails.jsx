import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import productApi from "../api/productApi";
import categories from "../data/categories";
import { useCart } from "../hooks/useCart";
import { formatCurrency } from "../utils/formatCurrency";
import QuantitySelector from "../components/cart/QuantitySelector";
import PageHeader from "../components/common/PageHeader";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProduct = async () => {
    setLoading(true);
    setError("");
    try {
      const found = await productApi.getProductById(id);
      setProduct(found || null);
    } catch (err) {
      if (/not found/i.test(err.message || "")) {
        setProduct(null);
      } else {
        setError("Unable to load this product. Is the backend running?");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div>
        <PageHeader title="Loading..." />
        <Loader message="Fetching product details..." />
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <PageHeader title="Something went wrong" />
        <ErrorMessage message={error} onRetry={fetchProduct} />
      </div>
    );
  }

  if (!product) {
    return (
      <div>
        <PageHeader title="Product Not Found" />
        <div className="container-custom py-20 text-center">
          <p className="text-brand-gray mb-6">
            The product you are looking for does not exist or has been removed.
          </p>
          <Link to="/menu" className="btn-primary text-sm">
            Back to Menu
          </Link>
        </div>
      </div>
    );
  }

  // Backend products carry availability as "available" + "stock" and the
  // category as a name; support the local mock shape as a fallback.
  const inStock =
    (product.available ?? product.inStock ?? true) &&
    (product.stock === undefined || product.stock > 0);

  const categoryName =
    categories.find((c) => c.id === product.category || c.name === product.category)?.name ||
    product.category;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div>
      <PageHeader title={product.name} />
      <div className="container-custom py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-brand-gray mb-8">
          <Link to="/" className="hover:text-brand-gold transition-colors">Home</Link>
          <span>/</span>
          <Link to="/menu" className="hover:text-brand-gold transition-colors">Menu</Link>
          <span>/</span>
          <span className="text-brand-brown font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <div className="aspect-square rounded-xl overflow-hidden bg-brand-bg">
            <img
              src={product.imageUrl || product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div>
            <span className="text-sm text-brand-gold font-medium uppercase tracking-wide">
              {categoryName}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-brand-brown mt-2">
              {product.name}
            </h1>
            <p className="text-2xl font-bold text-brand-brown mt-4">
              {formatCurrency(product.price)}
            </p>
            <p className="text-sm text-brand-gray leading-relaxed mt-4">
              {product.description}
            </p>

            {/* Availability */}
            <div className="mt-5">
              <span
                className={`inline-flex items-center gap-1.5 text-sm font-medium ${
                  inStock ? "text-green-600" : "text-red-500"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    inStock ? "bg-green-500" : "bg-red-400"
                  }`}
                />
                {inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>

            {/* Quantity and Add to Cart */}
            {inStock && (
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <QuantitySelector
                  quantity={quantity}
                  onIncrease={() => setQuantity((q) => q + 1)}
                  onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
                />
                <button
                  onClick={handleAddToCart}
                  className="btn-primary text-sm flex-1 sm:flex-none"
                >
                  {added ? "Added to Cart!" : "Add to Cart"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
