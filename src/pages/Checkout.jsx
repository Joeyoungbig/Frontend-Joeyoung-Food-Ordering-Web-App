import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import { formatCurrency } from "../utils/formatCurrency";
import { PAYMENT_METHODS, DELIVERY_FEE } from "../utils/constants";
import orderApi from "../api/orderApi";
import PageHeader from "../components/common/PageHeader";
import Button from "../components/common/Button";

export default function Checkout() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();

  const [form, setForm] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
    city: "",
    instructions: "",
    paymentMethod: "cod",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const total = subtotal + DELIVERY_FEE;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    if (!form.address.trim()) newErrors.address = "Delivery address is required";
    if (!form.city.trim()) newErrors.city = "City/Area is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    try {
      const method = PAYMENT_METHODS.find((m) => m.id === form.paymentMethod);
      await orderApi.createOrder({
        // Backend re-prices items server-side; it only needs ids + qty.
        items: items.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        address: form.address,
        cityArea: form.city,
        instructions: form.instructions,
        paymentMethod: method?.label || form.paymentMethod,
        deliveryFee: DELIVERY_FEE,
      });

      clearCart();
      setOrderPlaced(true);
    } catch (error) {
      setSubmitError(
        error.message || "Failed to place order. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0 && !orderPlaced) {
    return (
      <div>
        <PageHeader title="Checkout" />
        <div className="container-custom py-20 text-center">
          <p className="text-brand-gray mb-6">Your cart is empty.</p>
          <Link to="/menu" className="btn-primary text-sm">Browse Menu</Link>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div>
        <PageHeader title="Order Placed" />
        <div className="container-custom py-20 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-brand-brown mb-2">Order Confirmed!</h2>
            <p className="text-brand-gray mb-6">
              Thank you for your order. We will process it shortly. You can track your order from the My Orders page.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/orders" className="btn-primary text-sm">View Orders</Link>
              <Link to="/menu" className="btn-secondary text-sm">Continue Shopping</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Checkout" subtitle="Complete your order details below" />

      <div className="container-custom py-8 sm:py-12">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2 space-y-6">
              {/* Customer Info */}
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="text-base font-semibold text-brand-brown mb-4">Customer Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-brand-brown mb-1.5">Full Name</label>
                    <input type="text" name="fullName" value={form.fullName} onChange={handleChange} className="input-field" />
                    {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-brown mb-1.5">Email</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} className="input-field" />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-brand-brown mb-1.5">Phone Number</label>
                    <input type="tel" name="phone" value={form.phone} onChange={handleChange} className="input-field" />
                    {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                  </div>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="text-base font-semibold text-brand-brown mb-4">Delivery Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-brand-brown mb-1.5">Address</label>
                    <input type="text" name="address" value={form.address} onChange={handleChange} className="input-field" />
                    {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-brown mb-1.5">City / Area</label>
                    <input type="text" name="city" value={form.city} onChange={handleChange} className="input-field" />
                    {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-brown mb-1.5">Additional Instructions (optional)</label>
                    <textarea name="instructions" value={form.instructions} onChange={handleChange} rows={3} className="input-field resize-none" placeholder="Any special delivery instructions..." />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="text-base font-semibold text-brand-brown mb-4">Payment Method</h3>
                <div className="space-y-3">
                  {PAYMENT_METHODS.map((method) => (
                    <label
                      key={method.id}
                      className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                        form.paymentMethod === method.id
                          ? "border-brand-gold bg-brand-cream/50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={form.paymentMethod === method.id}
                        onChange={handleChange}
                        className="accent-brand-gold"
                      />
                      <span className="text-sm font-medium text-brand-brown">{method.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-brand-bg rounded-xl p-5">
                <h3 className="text-base font-semibold text-brand-brown mb-4">Order Summary</h3>
                <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-brand-gray truncate pr-2">
                        {item.name} x{item.quantity}
                      </span>
                      <span className="font-medium text-brand-brown shrink-0">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-200 pt-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-brand-gray">Subtotal</span>
                    <span className="font-medium">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-brand-gray">Delivery Fee</span>
                    <span className="font-medium">{formatCurrency(DELIVERY_FEE)}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-2">
                    <div className="flex justify-between">
                      <span className="font-semibold text-brand-brown">Total</span>
                      <span className="font-bold text-brand-brown">{formatCurrency(total)}</span>
                    </div>
                  </div>
                </div>
                {submitError && (
                  <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-600">
                    {submitError}
                  </div>
                )}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full mt-5"
                  disabled={submitting}
                >
                  {submitting ? "Placing Order..." : "Place Order"}
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
