import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { USER_ROLES } from "./utils/constants";

// Layout
import Layout from "./components/layout/Layout";

// Auth Guards
import ProtectedRoute from "./components/auth/ProtectedRoute";
import RoleRoute from "./components/auth/RoleRoute";

// Public Pages
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

// Protected Customer Pages
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import Checkout from "./pages/Checkout";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageProducts from "./pages/admin/ManageProducts";
import AddProduct from "./pages/admin/AddProduct";
import EditProduct from "./pages/admin/EditProduct";

// Super Admin Pages
import SuperAdminDashboard from "./pages/super-admin/SuperAdminDashboard";
import ManageUsers from "./pages/super-admin/ManageUsers";

// Staff Pages
import StaffOrders from "./pages/staff/StaffOrders";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route path="/" element={<Layout />}>
              {/* Public Routes */}
              <Route index element={<Home />} />
              <Route path="menu" element={<Menu />} />
              <Route path="product/:id" element={<ProductDetails />} />
              <Route path="cart" element={<Cart />} />
              <Route path="about" element={<About />} />
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />

              {/* Protected Customer Routes */}
              <Route
                path="profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="orders"
                element={
                  <ProtectedRoute>
                    <Orders />
                  </ProtectedRoute>
                }
              />
              <Route
                path="checkout"
                element={
                  <ProtectedRoute>
                    <Checkout />
                  </ProtectedRoute>
                }
              />

              {/* Super Admin Routes */}
              <Route
                path="super-admin"
                element={
                  <RoleRoute allowedRoles={[USER_ROLES.SUPER_ADMIN]}>
                    <SuperAdminDashboard />
                  </RoleRoute>
                }
              />
              <Route
                path="super-admin/users"
                element={
                  <RoleRoute allowedRoles={[USER_ROLES.SUPER_ADMIN]}>
                    <ManageUsers />
                  </RoleRoute>
                }
              />

              {/* Admin Routes (accessible by super-admin and admin) */}
              <Route
                path="admin"
                element={
                  <RoleRoute allowedRoles={[USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN]}>
                    <AdminDashboard />
                  </RoleRoute>
                }
              />
              <Route
                path="admin/products"
                element={
                  <RoleRoute allowedRoles={[USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN]}>
                    <ManageProducts />
                  </RoleRoute>
                }
              />
              <Route
                path="admin/products/new"
                element={
                  <RoleRoute allowedRoles={[USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN]}>
                    <AddProduct />
                  </RoleRoute>
                }
              />
              <Route
                path="admin/products/:id/edit"
                element={
                  <RoleRoute allowedRoles={[USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN]}>
                    <EditProduct />
                  </RoleRoute>
                }
              />

              {/* Staff Routes (accessible by super-admin, admin, and staff) */}
              <Route
                path="staff/orders"
                element={
                  <RoleRoute allowedRoles={[USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN, USER_ROLES.STAFF]}>
                    <StaffOrders />
                  </RoleRoute>
                }
              />

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
