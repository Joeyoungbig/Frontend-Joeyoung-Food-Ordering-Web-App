import { Link } from "react-router-dom";
import { useCart } from "../../hooks/useCart";
import { formatCurrency } from "../../utils/formatCurrency";
import QuantitySelector from "./QuantitySelector";

export default function CartItem({ item }) {
  const { removeFromCart, increaseQuantity, decreaseQuantity } = useCart();

  return (
    <div className="flex gap-4 py-4 border-b border-gray-100 last:border-0">
      <Link to={`/product/${item.id}`} className="shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg"
        />
      </Link>
      <div className="flex-1 min-w-0">
        <Link
          to={`/product/${item.id}`}
          className="text-sm font-semibold text-brand-brown hover:text-brand-gold transition-colors"
        >
          {item.name}
        </Link>
        <p className="text-sm text-brand-gray mt-0.5">{formatCurrency(item.price)}</p>
        <div className="flex items-center justify-between mt-3">
          <QuantitySelector
            quantity={item.quantity}
            onIncrease={() => increaseQuantity(item.id)}
            onDecrease={() => decreaseQuantity(item.id)}
          />
          <span className="text-sm font-bold text-brand-brown">
            {formatCurrency(item.price * item.quantity)}
          </span>
        </div>
      </div>
      <button
        onClick={() => removeFromCart(item.id)}
        className="self-start p-1.5 text-brand-gray hover:text-red-500 transition-colors"
        aria-label={`Remove ${item.name} from cart`}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
