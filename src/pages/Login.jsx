import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { APP_NAME } from "../utils/constants";
import Button from "../components/common/Button";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const from = location.state?.from?.pathname || "/";

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showDemo, setShowDemo] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    const result = await login(form.email, form.password);
    setLoading(false);

    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setError(result.message);
    }
  };

  const demoAccounts = [
    { label: "Super Admin", email: "admin@joeyoung.com", password: "admin123" },
    { label: "Admin", email: "manager@joeyoung.com", password: "admin123" },
    { label: "Staff", email: "staff@joeyoung.com", password: "staff123" },
    { label: "Customer", email: "customer@example.com", password: "customer123" },
  ];

  const fillDemo = (account) => {
    setForm({ email: account.email, password: account.password });
    setShowDemo(false);
    setError("");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <img
            src="/images/joeyoung-logo.png"
            alt={APP_NAME}
            className="h-16 w-auto object-contain mx-auto mb-4"
          />
          <h1 className="text-2xl font-bold text-brand-brown">Welcome Back</h1>
          <p className="text-sm text-brand-gray mt-1">
            Sign in to your {APP_NAME} account
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-600">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-brand-brown mb-1.5">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter your email"
                autoComplete="email"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-brand-brown mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  className="input-field !pr-10"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-gray hover:text-brand-brown transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={() => setRemember(!remember)}
                  className="accent-brand-gold w-4 h-4"
                />
                <span className="text-sm text-brand-gray">Remember me</span>
              </label>
            </div>
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full mt-6" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </Button>

          <p className="text-center text-sm text-brand-gray mt-4">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="text-brand-gold font-medium hover:underline">
              Sign Up
            </Link>
          </p>
        </form>

        {/* Demo Accounts */}
        <div className="mt-4">
          <button
            onClick={() => setShowDemo(!showDemo)}
            className="w-full text-center text-xs text-brand-gray hover:text-brand-gold transition-colors"
          >
            {showDemo ? "Hide" : "Show"} Demo Accounts (Development Only)
          </button>
          {showDemo && (
            <div className="mt-3 bg-brand-bg rounded-lg p-4 space-y-2">
              {demoAccounts.map((account) => (
                <button
                  key={account.label}
                  onClick={() => fillDemo(account)}
                  className="w-full text-left p-2 rounded-lg hover:bg-white transition-colors text-sm"
                >
                  <span className="font-medium text-brand-brown">{account.label}</span>
                  <span className="text-brand-gray ml-2 text-xs">({account.email})</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
