export default function QuantitySelector({ quantity, onIncrease, onDecrease }) {
  return (
    <div className="inline-flex items-center border border-gray-200 rounded-lg">
      <button
        onClick={onDecrease}
        className="px-3 py-1.5 text-brand-brown hover:bg-gray-100 transition-colors rounded-l-lg"
        aria-label="Decrease quantity"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
        </svg>
      </button>
      <span className="px-4 py-1.5 text-sm font-medium text-brand-brown min-w-[40px] text-center">
        {quantity}
      </span>
      <button
        onClick={onIncrease}
        className="px-3 py-1.5 text-brand-brown hover:bg-gray-100 transition-colors rounded-r-lg"
        aria-label="Increase quantity"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>
  );
}
