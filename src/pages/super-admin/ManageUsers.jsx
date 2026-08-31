import { useState, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import { USER_ROLES } from "../../utils/constants";
import userApi from "../../api/userApi";
import PageHeader from "../../components/common/PageHeader";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import ErrorMessage from "../../components/common/ErrorMessage";

export default function ManageUsers() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    role: USER_ROLES.CUSTOMER,
  });
  const [formError, setFormError] = useState("");

  const fetchUsers = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await userApi.getUsers();
      setUsers(data);
    } catch {
      setError("Unable to load users. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleChange = async (userId, newRole) => {
    if (userId === currentUser?.id) return;
    try {
      await userApi.updateUserRole(userId, newRole);
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
      );
    } catch (err) {
      alert(err.message || "Failed to update user role");
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.phone || !form.password) {
      setFormError("All fields are required");
      return;
    }
    try {
      const newUser = await userApi.addUser(form);
      setUsers((prev) => [...prev, newUser]);
      setForm({ fullName: "", email: "", phone: "", password: "", role: USER_ROLES.CUSTOMER });
      setShowAddForm(false);
      setFormError("");
    } catch (err) {
      setFormError(err.message || "Failed to create user");
    }
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case USER_ROLES.SUPER_ADMIN: return "bg-red-100 text-red-700";
      case USER_ROLES.ADMIN: return "bg-purple-100 text-purple-700";
      case USER_ROLES.STAFF: return "bg-blue-100 text-blue-700";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div>
      <PageHeader title="Manage Users" subtitle="View and manage user accounts and roles" />

      <div className="container-custom py-8 sm:py-12">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-brand-gray">{users.length} users</p>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? "Cancel" : "Add User"}
          </Button>
        </div>

        {/* Add User Form */}
        {showAddForm && (
          <form onSubmit={handleAddUser} className="bg-brand-cream rounded-xl p-5 mb-6">
            <h3 className="text-base font-semibold text-brand-brown mb-4">Add New User</h3>
            {formError && (
              <div className="mb-3 p-2.5 bg-red-50 border border-red-100 rounded-lg text-xs text-red-600">
                {formError}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <input type="text" placeholder="Full Name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="input-field" />
              <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" />
              <input type="tel" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" />
              <input type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="input-field" />
              <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="input-field">
                <option value={USER_ROLES.CUSTOMER}>Customer</option>
                <option value={USER_ROLES.STAFF}>Staff</option>
                <option value={USER_ROLES.ADMIN}>Admin</option>
              </select>
              <Button type="submit" variant="primary" size="md" className="!py-3">Create User</Button>
            </div>
          </form>
        )}

        {/* Users Table */}
        {loading ? (
          <Loader message="Loading users..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={fetchUsers} />
        ) : (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-brand-gray border-b border-gray-100 bg-brand-bg">
                  <th className="px-5 py-3 font-medium">Name</th>
                  <th className="px-5 py-3 font-medium">Email</th>
                  <th className="px-5 py-3 font-medium">Phone</th>
                  <th className="px-5 py-3 font-medium">Role</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-gray-50 last:border-0">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-brand-cream rounded-full flex items-center justify-center text-brand-brown text-xs font-medium">
                          {u.fullName?.charAt(0)?.toUpperCase()}
                        </div>
                        <span className="font-medium text-brand-brown">{u.fullName}</span>
                        {u.id === currentUser?.id && (
                          <span className="text-xs text-brand-gold">(You)</span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-3 text-brand-gray">{u.email}</td>
                    <td className="px-5 py-3 text-brand-gray">{u.phone}</td>
                    <td className="px-5 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${getRoleBadgeColor(u.role)}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${u.status === "active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
                        {u.status}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      {u.id !== currentUser?.id && u.role !== USER_ROLES.SUPER_ADMIN ? (
                        <select
                          value={u.role}
                          onChange={(e) => handleRoleChange(u.id, e.target.value)}
                          className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-brand-gold"
                        >
                          <option value={USER_ROLES.CUSTOMER}>Customer</option>
                          <option value={USER_ROLES.STAFF}>Staff</option>
                          <option value={USER_ROLES.ADMIN}>Admin</option>
                        </select>
                      ) : (
                        <span className="text-xs text-brand-gray">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
