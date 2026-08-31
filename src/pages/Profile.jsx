import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import PageHeader from "../components/common/PageHeader";
import Button from "../components/common/Button";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
  });
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateProfile(form);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <PageHeader title="My Profile" subtitle="View and manage your account information" />

      <div className="container-custom py-8 sm:py-12">
        <div className="max-w-2xl mx-auto">
          {saved && (
            <div className="mb-4 p-3 bg-green-50 border border-green-100 rounded-lg text-sm text-green-600">
              Profile updated successfully!
            </div>
          )}

          <div className="bg-white rounded-xl border border-gray-100 p-6">
            {/* Role Badge */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-brand-brown">Account Details</h2>
              <span className="text-xs px-3 py-1 bg-brand-gold/10 text-brand-gold font-medium rounded-full capitalize">
                {user?.role}
              </span>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-brand-brown mb-1.5">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    disabled={!editing}
                    className="input-field disabled:bg-gray-50 disabled:text-brand-gray"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-brown mb-1.5">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    disabled={!editing}
                    className="input-field disabled:bg-gray-50 disabled:text-brand-gray"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-brown mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    disabled={!editing}
                    className="input-field disabled:bg-gray-50 disabled:text-brand-gray"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-brown mb-1.5">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    disabled={!editing}
                    className="input-field disabled:bg-gray-50 disabled:text-brand-gray"
                  />
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                {editing ? (
                  <>
                    <Button type="submit" variant="primary" size="md">
                      Save Changes
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="md"
                      onClick={() => {
                        setEditing(false);
                        setForm({
                          fullName: user?.fullName || "",
                          email: user?.email || "",
                          phone: user?.phone || "",
                          address: user?.address || "",
                        });
                      }}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <Button
                    type="button"
                    variant="secondary"
                    size="md"
                    onClick={() => setEditing(true)}
                  >
                    Edit Profile
                  </Button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
