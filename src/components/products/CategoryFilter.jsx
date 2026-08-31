import categories from "../../data/categories";

export default function CategoryFilter({ selected, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange("")}
        className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
          selected === ""
            ? "bg-brand-gold text-white"
            : "bg-brand-bg text-brand-brown hover:bg-brand-cream"
        }`}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
            selected === cat.id
              ? "bg-brand-gold text-white"
              : "bg-brand-bg text-brand-brown hover:bg-brand-cream"
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
