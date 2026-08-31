import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="text-7xl font-bold text-brand-gold/20 mb-2">404</p>
        <h1 className="text-2xl font-bold text-brand-brown mb-3">Page Not Found</h1>
        <p className="text-brand-gray text-sm mb-8">
          The page you are looking for does not exist or has been moved. Let us help you find what you need.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary text-sm">
            Go Home
          </Link>
          <Link to="/menu" className="btn-secondary text-sm">
            Browse Menu
          </Link>
        </div>
      </div>
    </div>
  );
}
