import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import orderApi from "../../api/orderApi";
import productApi from "../../api/productApi";
import { formatCurrency } from "../../utils/formatCurrency";
import PageHeader from "../../components/common/PageHeader";

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [orderData, productData] = await Promise.all([
          orderApi.getOrders(),
          productApi.getProducts(),
        ]);
        setOrders(orderData);
        setTotalProducts(productData.length);
      } catch {
        // Stats stay at zero; detailed pages show their own error states
      }
    };
    fetchData();
  }, []);

  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === "Pending").length;
  const recentOrders = orders.slice(0, 5);

  const stats = [
    { label: "Total Products", value: totalProducts },
    { label: "Total Orders", value: totalOrders },
    { label: "Pending Orders", value: pendingOrders },
  ];

  return (
    <div>
      <PageHeader title="Admin Dashboard" subtitle="Manage your products and orders" />

      <div className="container-custom py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-5">
              <p className="text-xs text-brand-gray uppercase tracking-wide">{stat.label}</p>
              <p className="text-2xl font-bold text-brand-brown mt-1">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <Link to="/admin/products" className="flex items-center gap-3 p-4 bg-brand-cream rounded-xl hover:bg-brand-cream/80 transition-colors">
            <div className="w-10 h-10 bg-brand-gold/10 rounded-lg flex items-center justify-center text-brand-gold">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <span className="text-sm font-medium text-brand-brown">Manage Products</span>
          </Link>
          <Link to="/staff/orders" className="flex items-center gap-3 p-4 bg-brand-cream rounded-xl hover:bg-brand-cream/80 transition-colors">
            <div className="w-10 h-10 bg-brand-gold/10 rounded-lg flex items-center justify-center text-brand-gold">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <span className="text-sm font-medium text-brand-brown">View Orders</span>
          </Link>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-base font-semibold text-brand-brown mb-4">Recent Orders</h3>
          {recentOrders.length === 0 ? (
            <p className="text-sm text-brand-gray py-6 text-center">No orders yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-brand-gray border-b border-gray-100">
                    <th className="pb-3 font-medium">Order ID</th>
                    <th className="pb-3 font-medium">Customer</th>
                    <th className="pb-3 font-medium">Total</th>
                    <th className="pb-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-gray-50 last:border-0">
                      <td className="py-3 text-brand-brown font-medium">{order.id}</td>
                      <td className="py-3 text-brand-gray">{order.customer?.fullName}</td>
                      <td className="py-3 text-brand-brown">{formatCurrency(order.total)}</td>
                      <td className="py-3">
                        <span className="text-xs px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full">
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
