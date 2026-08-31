import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useCart } from "../../hooks/useCart";
import { USER_ROLES } from "../../utils/constants";
import { APP_NAME } from "../../utils/constants";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();

  const getNavLinks = () => {
    if (!isAuthenticated) {
      return [
        { to: "/", label: "Home" },
        { to: "/menu", label: "Menu" },
        { to: "/about", label: "About" },
      ];
    }

    const { role } = user;

    if (role === USER_ROLES.SUPER_ADMIN) {
      return [
        { to: "/super-admin", label: "Dashboard" },
        { to: "/admin/products", label: "Products" },
        { to: "/super-admin/users", label: "Users" },
        { to: "/staff/orders", label: "Orders" },
      ];
    }

    if (role === USER_ROLES.ADMIN) {
      return [
        { to: "/admin", label: "Dashboard" },
        { to: "/admin/products", label: "Products" },
        { to: "/staff/orders", label: "Orders" },
      ];
    }

    if (role === USER_ROLES.STAFF) {
      return [
        { to: "/staff/orders", label: "Orders" },
      ];
    }

    return [
      { to: "/", label: "Home" },
      { to: "/menu", label: "Menu" },
      { to: "/about", label: "About" },
      { to: "/orders", label: "My Orders" },
    ];
  };

  const navLinks = getNavLinks();

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "text-brand-gold"
        : "text-brand-brown hover:text-brand-gold"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <nav className="container-custom flex items-center justify-between h-16 sm:h-18">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img
            src="/images/joeyoung-logo.png"
            alt={APP_NAME}
            className="h-10 sm:h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === "/"}>
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              {/* Cart for customers */}
              {user.role === USER_ROLES.CUSTOMER && (
                <Link
                  to="/cart"
                  className="relative p-2 text-brand-brown hover:text-brand-gold transition-colors"
                  aria-label="Cart"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                  </svg>
                  {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-gold text-white text-xs rounded-full flex items-center justify-center">
                      {totalItems}
                    </span>
                  )}
                </Link>
              )}

              {/* Profile link */}
              <Link
                to="/profile"
                className="hidden sm:flex items-center gap-2 text-sm text-brand-brown hover:text-brand-gold transition-colors"
              >
                <div className="w-7 h-7 bg-brand-cream rounded-full flex items-center justify-center text-brand-brown text-xs font-medium">
                  {user.fullName?.charAt(0)?.toUpperCase()}
                </div>
                <span className="text-sm font-medium">{user.fullName?.split(" ")[0]}</span>
              </Link>

              <button
                onClick={logout}
                className="hidden sm:block text-sm text-brand-gray hover:text-red-600 transition-colors font-medium"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/cart"
                className="relative p-2 text-brand-brown hover:text-brand-gold transition-colors"
                aria-label="Cart"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-gold text-white text-xs rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>
              <Link to="/login" className="btn-primary text-sm !px-4 !py-2">
                Login
              </Link>
            </>
          )}

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2 text-brand-brown"
            aria-label="Open menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navLinks={navLinks}
      />
    </header>
  );
}
