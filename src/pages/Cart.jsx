import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";
import EmptyState from "../components/common/EmptyState";
import PageHeader from "../components/common/PageHeader";

export default function Cart() {
  const { items, subtotal, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div>
        <PageHeader title="Your Cart" />
        <div className="container-custom">
          <EmptyState
            title="Your cart is empty"
            message="Looks like you haven't added anything to your cart yet. Browse our menu to find something delicious!"
            actionText="Browse Menu"
            actionLink="/menu"
          />
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Your Cart" subtitle={`${items.length} item${items.length > 1 ? "s" : ""} in your cart`} />

      <div className="container-custom py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-brand-brown">Cart Items</h2>
              <button
                onClick={clearCart}
                className="text-sm text-red-500 hover:text-red-600 font-medium transition-colors"
              >
                Clear Cart
              </button>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-4 sm:p-5">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
            <div className="mt-6">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 text-sm text-brand-gold font-medium hover:underline"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <CartSummary subtotal={subtotal} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
