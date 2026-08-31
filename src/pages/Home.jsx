import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import productApi from "../api/productApi";
import categories from "../data/categories";
import ProductCard from "../components/products/ProductCard";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchFeatured = async () => {
    setLoading(true);
    setError("");
    try {
      // Backend endpoint: GET /api/v1/products?featured=true
      const featured = await productApi.getFeaturedProducts();
      setFeaturedProducts(featured.slice(0, 8));
    } catch {
      setError("Unable to load products. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeatured();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-brand-cream">
        {/* Decorative background blobs */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-[28rem] h-[28rem] bg-brand-gold-light/10 rounded-full blur-3xl pointer-events-none" />

        <div className="container-custom relative py-16 sm:py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">
            {/* Left: copy */}
            <div>
              <span className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-1.5 bg-white rounded-full shadow-md text-xs sm:text-sm font-semibold text-brand-gold">
                <span className="w-2 h-2 bg-brand-gold rounded-full animate-pulse" />
                Freshly Baked Every Day
              </span>

              <h1 className="animate-fade-in-up [animation-delay:120ms] mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-brown leading-tight">
                Freshly Made.{" "}
                <span className="text-brand-gold">Deliciously Yours.</span>
              </h1>

              <p className="animate-fade-in-up [animation-delay:240ms] mt-4 text-base sm:text-lg text-brand-brown/70 leading-relaxed max-w-xl">
                From freshly baked bread and delicious pastries to snacks and small chops,
                Joeyoung Foods & Bakery brings quality and great taste to every order.
              </p>

              <div className="animate-fade-in-up [animation-delay:360ms] mt-8 flex flex-wrap gap-3">
                <Link to="/menu" className="btn-primary text-sm sm:text-base shadow-hero-gold">
                  Order Now
                </Link>
                <Link to="/menu" className="btn-secondary text-sm sm:text-base bg-white/60 shadow-md">
                  Explore Menu
                </Link>
              </div>

              {/* Address */}
              <div className="animate-fade-in-up [animation-delay:480ms] mt-8 flex items-start gap-3 max-w-md">
                <div className="w-10 h-10 shrink-0 bg-white rounded-full shadow-md flex items-center justify-center text-brand-gold">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-gold">
                    Visit Us
                  </p>
                  <p className="text-sm text-brand-brown/80 leading-relaxed">
                    Zone C15 Behind Faith Mediplex Hospital, Old Karmo, Abuja
                  </p>
                </div>
              </div>
            </div>

            {/* Right: image composition */}
            <div className="animate-fade-in [animation-delay:200ms] relative mx-auto w-full max-w-md lg:max-w-none">
              {/* Main bakery image */}
              <div className="animate-scale-in [animation-delay:300ms] relative rounded-3xl overflow-hidden shadow-hero ring-1 ring-brand-brown/10">
                <img
                  src="/images/baked-product-hero.png"
                  alt="Freshly baked product display at the Joeyoung bakery shop"
                  className="w-full h-[320px] sm:h-[420px] lg:h-[500px] object-cover"
                  loading="eager"
                  onError={(e) => {
                    // Fall back to a stock bakery photo if the local image is missing
                    if (!e.target.dataset.fallback) {
                      e.target.dataset.fallback = "1";
                      e.target.src =
                        "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=900&h=1000&fit=crop";
                    }
                  }}
                />
                {/* Soft gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/40 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Overlapping chef card */}
              <div className="animate-float absolute -bottom-8 -left-4 sm:-left-8 w-36 sm:w-44 lg:w-52">
                <div className="rounded-2xl overflow-hidden border-4 border-white shadow-card-float">
                  <img
                    src="images/nigerian-baker.png"
                    alt="Young chef holding freshly baked bread in the Joeyoung kitchen"
                    className="w-full h-40 sm:h-48 lg:h-56 object-cover"
                    onError={(e) => {
                      // Fall back to a stock chef photo if the local image is missing
                      if (!e.target.dataset.fallback) {
                        e.target.dataset.fallback = "1";
                        e.target.src =
                          "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=500&h=600&fit=crop";
                      }
                    }}
                    loading="eager"
                  />
                </div>
                <div className="mt-2 bg-white rounded-xl shadow-md px-3 py-2 flex items-center gap-2">
                  <span className="text-lg">👨🏾‍🍳</span>
                  <span className="text-xs font-semibold text-brand-brown">
                    Made with love, daily
                  </span>
                </div>
              </div>

              {/* Floating badge: fresh */}
              <div className="animate-float-slow absolute -top-5 -right-2 sm:-right-5 bg-white rounded-2xl shadow-card-float px-4 py-3 flex items-center gap-2.5">
                <span className="w-9 h-9 bg-brand-gold/10 rounded-full flex items-center justify-center text-lg">
                  🥖
                </span>
                <div>
                  <p className="text-xs font-bold text-brand-brown">100% Fresh</p>
                  <p className="text-[11px] text-brand-gray">Baked every morning</p>
                </div>
              </div>

              {/* Floating badge: rating */}
              <div className="animate-float absolute -bottom-6 right-6 bg-white rounded-2xl shadow-card-float px-4 py-3 flex items-center gap-2.5 [animation-delay:1.5s]">
                <span className="w-9 h-9 bg-yellow-100 rounded-full flex items-center justify-center text-lg">
                  ⭐
                </span>
                <div>
                  <p className="text-xs font-bold text-brand-brown">Loved by customers</p>
                  <p className="text-[11px] text-brand-gray">Trusted taste in Abuja</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom spacing for the floating chef card */}
        <div className="h-10 lg:h-14" />
      </section>

      {/* Categories Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-brown">
              Browse by Category
            </h2>
            <p className="mt-2 text-brand-gray text-sm sm:text-base">
              Find your favorite treats from our wide selection
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/menu?category=${cat.id}`}
                className="flex flex-col items-center p-4 bg-brand-bg rounded-xl hover:bg-brand-cream transition-colors group"
              >
                <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center mb-2 group-hover:bg-brand-gold/20 transition-colors">
                  <span className="text-xl">
                    {cat.id === "bread" && "🍞"}
                    {cat.id === "pastries" && "🥐"}
                    {cat.id === "snacks" && "🍿"}
                    {cat.id === "cakes" && "🎂"}
                    {cat.id === "small-chops" && "🥟"}
                    {cat.id === "traditional-snacks" && "🍘"}
                    {cat.id === "drinks" && "🥤"}
                  </span>
                </div>
                <span className="text-xs sm:text-sm font-medium text-brand-brown text-center">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding bg-brand-bg">
        <div className="container-custom">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-brand-brown">
                Featured Products
              </h2>
              <p className="mt-1 text-brand-gray text-sm">
                Our most popular items loved by customers
              </p>
            </div>
            <Link
              to="/menu"
              className="hidden sm:inline-block text-sm text-brand-gold font-medium hover:underline"
            >
              View All
            </Link>
          </div>
          {loading ? (
            <Loader message="Loading fresh picks..." />
          ) : error ? (
            <ErrorMessage message={error} onRetry={fetchFeatured} />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <div className="mt-6 text-center sm:hidden">
                <Link to="/menu" className="btn-secondary text-sm">
                  View All Products
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-brown">
              Why Choose Joeyoung
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Freshly Made",
                desc: "Every product is prepared fresh, ensuring the best taste and quality with every order.",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: "Quality Ingredients",
                desc: "We use only the finest ingredients sourced from trusted suppliers.",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                  </svg>
                ),
                title: "Easy Ordering",
                desc: "Browse our menu and place your order in just a few clicks.",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                ),
                title: "Great Taste",
                desc: "Every bite delivers an unforgettable flavor that keeps customers coming back.",
              },
            ].map((item) => (
              <div key={item.title} className="text-center p-6">
                <div className="w-14 h-14 bg-brand-cream rounded-xl flex items-center justify-center mx-auto mb-4 text-brand-gold">
                  {item.icon}
                </div>
                <h3 className="text-base font-semibold text-brand-brown mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-brand-gray leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-brand-brown">
        <div className="container-custom py-14 sm:py-20 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Ready to Place an Order?
          </h2>
          <p className="text-brand-cream/70 text-sm sm:text-base max-w-lg mx-auto mb-8">
            Explore our full menu of freshly baked bread, pastries, snacks, and more.
            Order now and enjoy the taste of quality.
          </p>
          <Link to="/menu" className="btn-primary text-sm sm:text-base">
            Explore the Menu
          </Link>
        </div>
      </section>
    </div>
  );
}
