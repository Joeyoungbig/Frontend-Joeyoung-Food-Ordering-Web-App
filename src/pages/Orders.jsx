import { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import orderApi from "../api/orderApi";
import { formatCurrency } from "../utils/formatCurrency";
import PageHeader from "../components/common/PageHeader";
import EmptyState from "../components/common/EmptyState";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";

const statusColors = {
  Pending: "bg-yellow-100 text-yellow-700",
  Confirmed: "bg-blue-100 text-blue-700",
  Preparing: "bg-purple-100 text-purple-700",
  "Out for Delivery": "bg-orange-100 text-orange-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

export default function Orders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await orderApi.getOrdersByUserId(user?.id);
      setOrders(data);
    } catch {
      setError("Unable to load your orders. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) fetchOrders();
  }, [user]);

  return (
    <div>
      <PageHeader title="My Orders" subtitle="Track your order history and status" />

      <div className="container-custom py-8 sm:py-12">
        {loading ? (
          <Loader message="Loading your orders..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={fetchOrders} />
        ) : orders.length === 0 ? (
          <EmptyState
            title="No orders yet"
            message="You haven't placed any orders yet. Browse our menu to get started!"
            actionText="Browse Menu"
            actionLink="/menu"
          />
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-sm transition-shadow"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <p className="text-sm font-semibold text-brand-brown">{order.id}</p>
                    <p className="text-xs text-brand-gray mt-0.5">
                      {new Date(order.createdAt).toLocaleDateString("en-NG", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                      statusColors[order.status] || "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="text-sm text-brand-gray mb-3">
                  {order.items.length} item{order.items.length > 1 ? "s" : ""} —{" "}
                  {order.items.map((item) => `${item.name} x${item.quantity}`).join(", ")}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span
                    className={`text-xs font-medium ${
                      order.paymentStatus === "Paid" ? "text-green-600" : "text-yellow-600"
                    }`}
                  >
                    Payment: {order.paymentStatus}
                  </span>
                  <span className="text-sm font-bold text-brand-brown">
                    {formatCurrency(order.total)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
