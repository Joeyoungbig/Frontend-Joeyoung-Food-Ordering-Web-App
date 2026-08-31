import { Link } from "react-router-dom";
import PageHeader from "../components/common/PageHeader";

export default function About() {
  return (
    <div>
      <PageHeader
        title="About Us"
        subtitle="Learn more about Joeyoung Foods & Bakery"
      />

      <div className="container-custom py-12 sm:py-16">
        {/* Brand Story */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-brown mb-4">
              Our Story
            </h2>
            <p className="text-brand-gray leading-relaxed">
              Joeyoung Foods & Bakery was founded with a simple mission: to bring
              freshly made, high-quality food and bakery products to our community.
              What started as a small passion for baking has grown into a trusted
              name for delicious bread, pastries, snacks, and more.
            </p>
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
            <div className="p-6 bg-brand-cream rounded-xl">
              <div className="w-12 h-12 bg-brand-gold/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-brand-brown mb-2">
                Commitment to Quality
              </h3>
              <p className="text-sm text-brand-gray leading-relaxed">
                Every product we make is crafted with care using quality
                ingredients. We believe that great taste starts with great
                materials and attention to detail.
              </p>
            </div>

            <div className="p-6 bg-brand-cream rounded-xl">
              <div className="w-12 h-12 bg-brand-gold/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-brand-brown mb-2">
                Fresh Every Day
              </h3>
              <p className="text-sm text-brand-gray leading-relaxed">
                Our products are prepared fresh daily. From our bread to our
                pastries and small chops, freshness is at the heart of everything
                we do.
              </p>
            </div>

            <div className="p-6 bg-brand-cream rounded-xl">
              <div className="w-12 h-12 bg-brand-gold/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-brand-brown mb-2">
                Customer Focused
              </h3>
              <p className="text-sm text-brand-gray leading-relaxed">
                Our customers are at the center of our business. We listen,
                improve, and strive to deliver an experience that goes beyond
                just food.
              </p>
            </div>

            <div className="p-6 bg-brand-cream rounded-xl">
              <div className="w-12 h-12 bg-brand-gold/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0A1.75 1.75 0 013 15.546V12a9 9 0 0118 0v3.546z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-brand-brown mb-2">
                Bakery & Food Experts
              </h3>
              <p className="text-sm text-brand-gray leading-relaxed">
                With a deep passion for baking and food preparation, our team
                brings expertise and creativity to every product in our menu.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center bg-brand-brown rounded-xl p-8 sm:p-12">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
              Ready to Taste the Difference?
            </h2>
            <p className="text-brand-cream/70 text-sm mb-6 max-w-md mx-auto">
              Explore our menu and discover why our customers keep coming back
              for more.
            </p>
            <Link to="/menu" className="btn-primary text-sm">
              Explore Our Menu
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
