import { useState, useEffect } from "react";
import orderApi from "../../api/orderApi";
import { formatCurrency } from "../../utils/formatCurrency";
import { ORDER_STATUSES } from "../../utils/constants";
import PageHeader from "../../components/common/PageHeader";
import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";

const statusColors = {
  Pending: "bg-yellow-100 text-yellow-700",
  Confirmed: "bg-blue-100 text-blue-700",
  Preparing: "bg-purple-100 text-purple-700",
  "Out for Delivery": "bg-orange-100 text-orange-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

export default function StaffOrders() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await orderApi.getOrders();
      setOrders(data);
    } catch {
      setError("Unable to load orders. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await orderApi.updateOrderStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      );
      if (selectedOrder?.id === orderId) {
        setSelectedOrder({ ...selectedOrder, status: newStatus });
      }
    } catch (err) {
      alert(err.message || "Failed to update order status");
    }
  };

  return (
    <div>
      <PageHeader title="Order Management" subtitle="View and manage all customer orders" />

      <div className="container-custom py-8 sm:py-12">
        {loading ? (
          <Loader message="Loading orders..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={fetchOrders} />
        ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Orders List */}
          <div className="lg:col-span-2">
            <p className="text-sm text-brand-gray mb-4">{orders.length} orders</p>

            {orders.length === 0 ? (
              <div className="bg-white rounded-xl border border-gray-100 p-10 text-center">
                <p className="text-brand-gray text-sm">No orders yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((order) => (
                  <button
                    key={order.id}
                    onClick={() => setSelectedOrder(order)}
                    className={`w-full text-left bg-white rounded-xl border p-4 hover:shadow-sm transition-all ${
                      selectedOrder?.id === order.id
                        ? "border-brand-gold ring-1 ring-brand-gold"
                        : "border-gray-100"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-brand-brown">{order.id}</p>
                        <p className="text-xs text-brand-gray mt-0.5">
                          {order.customer?.fullName}
                        </p>
                        <p className="text-xs text-brand-gray mt-0.5">
                          {new Date(order.createdAt).toLocaleDateString("en-NG", {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                      <div className="text-right">
                        <span
                          className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                            statusColors[order.status] || "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {order.status}
                        </span>
                        <p className="text-sm font-bold text-brand-brown mt-1.5">
                          {formatCurrency(order.total)}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Order Details */}
          <div className="lg:col-span-1">
            {selectedOrder ? (
              <div className="sticky top-24 bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="text-base font-semibold text-brand-brown mb-4">Order Details</h3>

                {/* Customer Info */}
                <div className="mb-4">
                  <p className="text-xs text-brand-gray uppercase tracking-wide mb-1">Customer</p>
                  <p className="text-sm font-medium text-brand-brown">{selectedOrder.customer?.fullName}</p>
                  <p className="text-xs text-brand-gray">{selectedOrder.customer?.email}</p>
                  <p className="text-xs text-brand-gray">{selectedOrder.customer?.phone}</p>
                </div>

                {/* Delivery Info */}
                <div className="mb-4">
                  <p className="text-xs text-brand-gray uppercase tracking-wide mb-1">Delivery</p>
                  <p className="text-sm text-brand-brown">{selectedOrder.delivery?.address}</p>
                  <p className="text-xs text-brand-gray">{selectedOrder.delivery?.cityArea}</p>
                  {selectedOrder.delivery?.instructions && (
                    <p className="text-xs text-brand-gray mt-1 italic">
                      Note: {selectedOrder.delivery.instructions}
                    </p>
                  )}
                </div>

                {/* Items */}
                <div className="mb-4">
                  <p className="text-xs text-brand-gray uppercase tracking-wide mb-2">Items</p>
                  <div className="space-y-1.5">
                    {selectedOrder.items.map((item) => (
                      <div key={item.productId} className="flex justify-between text-sm">
                        <span className="text-brand-gray">{item.name} x{item.quantity}</span>
                        <span className="font-medium text-brand-brown">
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Totals */}
                <div className="border-t border-gray-100 pt-3 mb-4 space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <span className="text-brand-gray">Subtotal</span>
                    <span>{formatCurrency(selectedOrder.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-brand-gray">Delivery</span>
                    <span>{formatCurrency(selectedOrder.deliveryFee)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-brand-brown pt-1 border-t border-gray-100">
                    <span>Total</span>
                    <span>{formatCurrency(selectedOrder.total)}</span>
                  </div>
                </div>

                {/* Update Status */}
                <div>
                  <p className="text-xs text-brand-gray uppercase tracking-wide mb-2">Update Status</p>
                  <select
                    value={selectedOrder.status}
                    onChange={(e) => updateOrderStatus(selectedOrder.id, e.target.value)}
                    className="input-field text-sm"
                  >
                    {ORDER_STATUSES.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              </div>
            ) : (
              <div className="bg-brand-bg rounded-xl p-8 text-center">
                <p className="text-sm text-brand-gray">Select an order to view details</p>
              </div>
            )}
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
