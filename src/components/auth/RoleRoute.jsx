import { Navigate, Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function RoleRoute({ children, allowedRoles }) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return (
      <div className="container-custom py-20 text-center">
        <div className="max-w-md mx-auto">
          <svg
            className="w-16 h-16 text-red-400 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
          <h2 className="text-2xl font-bold text-brand-brown mb-2">Access Denied</h2>
          <p className="text-brand-gray mb-6">
            You do not have permission to access this page.
          </p>
          <Link to="/" className="btn-primary text-sm">
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  return children;
}
