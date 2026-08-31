import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { APP_NAME } from "../../utils/constants";

export default function MobileMenu({ isOpen, onClose, navLinks }) {
  const { user, isAuthenticated, logout } = useAuth();

  if (!isOpen) return null;

  const handleNavClick = () => onClose();

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] md:hidden">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="absolute right-0 top-0 h-full w-72 bg-white shadow-xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <span className="text-base font-bold text-brand-brown">{APP_NAME}</span>
          <button
            onClick={onClose}
            className="p-1.5 text-brand-gray hover:text-brand-brown transition-colors"
            aria-label="Close menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* User info */}
        {isAuthenticated && (
          <div className="px-5 py-3 bg-brand-cream border-b border-gray-100">
            <p className="text-sm font-semibold text-brand-brown">{user.fullName}</p>
            <p className="text-xs text-brand-gray">{user.email}</p>
            <span className="inline-block mt-1 text-xs px-2 py-0.5 bg-brand-gold/10 text-brand-gold rounded-full capitalize">
              {user.role}
            </span>
          </div>
        )}

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto py-3">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={handleNavClick}
              end={link.to === "/"}
              className={({ isActive }) =>
                `block px-5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-brand-gold bg-brand-cream/50"
                    : "text-brand-brown hover:text-brand-gold hover:bg-gray-50"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          {!isAuthenticated && (
            <NavLink
              to="/cart"
              onClick={handleNavClick}
              className={({ isActive }) =>
                `block px-5 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? "text-brand-gold bg-brand-cream/50" : "text-brand-brown hover:text-brand-gold hover:bg-gray-50"
                }`
              }
            >
              Cart
            </NavLink>
          )}
        </nav>

        {/* Bottom actions */}
        <div className="border-t border-gray-100 px-5 py-3 space-y-2">
          {isAuthenticated ? (
            <>
              <Link
                to="/profile"
                onClick={handleNavClick}
                className="block px-4 py-2.5 text-sm font-medium text-brand-brown hover:text-brand-gold hover:bg-gray-50 rounded-lg transition-colors"
              >
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={handleNavClick}
                className="block w-full text-center btn-primary text-sm !py-2.5"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={handleNavClick}
                className="block w-full text-center btn-secondary text-sm !py-2.5"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
