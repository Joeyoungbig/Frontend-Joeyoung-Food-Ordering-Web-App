import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import productApi from "../api/productApi";
import categories from "../data/categories";
import PageHeader from "../components/common/PageHeader";
import ProductGrid from "../components/products/ProductGrid";
import ProductSearch from "../components/products/ProductSearch";
import CategoryFilter from "../components/products/CategoryFilter";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";

export default function Menu() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "";

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    setLoading(true);
    setError("");
    try {
      const all = await productApi.getProducts();
      setProducts(all);
    } catch {
      setError("Unable to load the menu. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = products;

    if (category) {
      // Filter buttons carry the category slug; backend products store the
      // category name, so match against both.
      const cat = categories.find((c) => c.id === category);
      result = result.filter(
        (p) =>
          p.category === category ||
          (cat && p.category?.toLowerCase() === cat.name.toLowerCase())
      );
    }

    if (search.trim()) {
      const query = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    return result;
  }, [products, search, category]);

  return (
    <div>
      <PageHeader
        title="Our Menu"
        subtitle="Browse our full selection of freshly prepared foods, pastries, and snacks"
      />

      <div className="container-custom py-8 sm:py-12">
        {/* Search and Filter */}
        <div className="space-y-4 mb-8">
          <div className="max-w-md">
            <ProductSearch value={search} onChange={setSearch} />
          </div>
          <CategoryFilter selected={category} onChange={setCategory} />
        </div>

        {/* Product Grid */}
        {loading ? (
          <Loader message="Loading menu..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={fetchProducts} />
        ) : (
          <>
            {/* Results count */}
            <p className="text-sm text-brand-gray mb-6">
              Showing {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
              {category && (
                <span>
                  {" "}in <span className="text-brand-gold font-medium">{category.replace("-", " ")}</span>
                </span>
              )}
              {search && (
                <span>
                  {" "}matching &ldquo;<span className="text-brand-gold font-medium">{search}</span>&rdquo;
                </span>
              )}
            </p>
            <ProductGrid products={filteredProducts} />
          </>
        )}
      </div>
    </div>
  );
}
