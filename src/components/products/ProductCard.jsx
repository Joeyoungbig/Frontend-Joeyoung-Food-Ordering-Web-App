import { Link } from "react-router-dom";
import { useCart } from "../../hooks/useCart";
import { formatCurrency } from "../../utils/formatCurrency";
import categories from "../../data/categories";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  // Backend products store the category as a name (e.g. "Bread");
  // fall back to a name lookup for locally-shaped products.
  const categoryName =
    categories.find((c) => c.id === product.category || c.name === product.category)?.name ||
    product.category;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300"
    >
      <div className="aspect-square overflow-hidden bg-brand-bg">
        <img
          src={product.imageUrl || product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <span className="text-xs text-brand-gold font-medium uppercase tracking-wide">
          {categoryName}
        </span>
        <h3 className="text-sm font-semibold text-brand-brown mt-1 group-hover:text-brand-gold transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center justify-between mt-3">
          <span className="text-base font-bold text-brand-brown">
            {formatCurrency(product.price)}
          </span>
          <button
            onClick={handleAddToCart}
            className="px-3 py-1.5 bg-brand-gold text-white text-xs font-medium rounded-lg hover:bg-brand-gold-light transition-colors focus:outline-none focus:ring-2 focus:ring-brand-gold focus:ring-offset-1"
            aria-label={`Add ${product.name} to cart`}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
}
