import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import orderApi from "../../api/orderApi";
import productApi from "../../api/productApi";
import userApi from "../../api/userApi";
import { formatCurrency } from "../../utils/formatCurrency";
import PageHeader from "../../components/common/PageHeader";

export default function SuperAdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);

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
      try {
        const userData = await userApi.getUsers();
        setTotalUsers(userData.length);
      } catch {
        // Users stat stays at zero if the endpoint is unavailable
      }
    };
    fetchData();
  }, []);

  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === "Pending").length;
  const recentOrders = orders.slice(0, 5);

  const stats = [
    { label: "Total Products", value: totalProducts, color: "bg-blue-50 text-blue-600" },
    { label: "Total Orders", value: totalOrders, color: "bg-green-50 text-green-600" },
    { label: "Pending Orders", value: pendingOrders, color: "bg-yellow-50 text-yellow-600" },
    { label: "Total Users", value: totalUsers, color: "bg-purple-50 text-purple-600" },
  ];

  return (
    <div>
      <PageHeader title="Super Admin Dashboard" subtitle="Overview of your entire platform" />

      <div className="container-custom py-8 sm:py-12">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-5">
              <p className="text-xs text-brand-gray uppercase tracking-wide">{stat.label}</p>
              <p className="text-2xl font-bold text-brand-brown mt-1">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Link
            to="/admin/products/new"
            className="flex items-center gap-3 p-4 bg-brand-cream rounded-xl hover:bg-brand-cream/80 transition-colors"
          >
            <div className="w-10 h-10 bg-brand-gold/10 rounded-lg flex items-center justify-center text-brand-gold">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <span className="text-sm font-medium text-brand-brown">Add Product</span>
          </Link>
          <Link
            to="/super-admin/users"
            className="flex items-center gap-3 p-4 bg-brand-cream rounded-xl hover:bg-brand-cream/80 transition-colors"
          >
            <div className="w-10 h-10 bg-brand-gold/10 rounded-lg flex items-center justify-center text-brand-gold">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <span className="text-sm font-medium text-brand-brown">Manage Users</span>
          </Link>
          <Link
            to="/staff/orders"
            className="flex items-center gap-3 p-4 bg-brand-cream rounded-xl hover:bg-brand-cream/80 transition-colors"
          >
            <div className="w-10 h-10 bg-brand-gold/10 rounded-lg flex items-center justify-center text-brand-gold">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <span className="text-sm font-medium text-brand-brown">View Orders</span>
          </Link>
        </div>

        {/* Recent Orders */}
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
