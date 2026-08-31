import { Link } from "react-router-dom";
import { formatCurrency } from "../../utils/formatCurrency";

export default function CartSummary({ subtotal, showCheckout = true }) {
  return (
    <div className="bg-brand-bg rounded-xl p-5">
      <h3 className="text-base font-semibold text-brand-brown mb-4">Order Summary</h3>
      <div className="space-y-2.5">
        <div className="flex justify-between text-sm">
          <span className="text-brand-gray">Subtotal</span>
          <span className="font-medium text-brand-brown">{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-brand-gray">Delivery</span>
          <span className="text-brand-gray text-xs">Calculated at checkout</span>
        </div>
        <div className="border-t border-gray-200 pt-2.5 mt-2.5">
          <div className="flex justify-between">
            <span className="font-semibold text-brand-brown">Total</span>
            <span className="font-bold text-brand-brown">{formatCurrency(subtotal)}</span>
          </div>
        </div>
      </div>
      {showCheckout && (
        <Link to="/checkout" className="btn-primary w-full mt-5 text-sm">
          Proceed to Checkout
        </Link>
      )}
    </div>
  );
}
