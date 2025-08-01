import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from '@/contexts/AuthContext';
import { CartProvider } from '@/contexts/CartContext';

// Import your pages
import Home from './pages/Index';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import BuildPC from './pages/BuildPC';
import Contact from './pages/Contact';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderDetails from './pages/OrderDetails';
import OrderList from './pages/OrderListUsers';  // FIXED: Import from correct location
import NotFound from './pages/NotFound';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminLogin from './pages/AdminLogin';
import ProductList from './pages/admin/ProductList';
import ProductEdit from './pages/admin/ProductEdit';
import ProductCreate from './pages/admin/ProductCreate';
import AdminOrderList from './pages/admin/AdminOrderList';  // FIXED: Import as AdminOrderList
import AdminOrderDetail from './pages/admin/AdminOrderDetail'; // ADDED: Missing import
import AdminUserList from './pages/admin/UserList';

import ProtectedRoute from './components/ProtectedRoute';
import InvoiceViewer from './pages/admin/InvoiceViewer';
// import TestOrderDetail from './pages/admin/TestOrderDeatil';


function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <TooltipProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/build-pc" element={<BuildPC />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<About />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/admin/invoice/:id" element={<InvoiceViewer />} />

              {/* Protected Routes */}
              <Route path="/checkout" element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              } />
              <Route path="/profile" element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } />
              <Route path="/orders" element={
                <ProtectedRoute>
                  <OrderList />  {/* FIXED: This now uses the user OrderList */}
                </ProtectedRoute>
              } />
              <Route path="/order/:id" element={
                <ProtectedRoute>
                  <OrderDetails />
                </ProtectedRoute>
              } />
              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={
                <ProtectedRoute adminOnly>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/admin/products" element={
                <ProtectedRoute adminOnly>
                  <ProductList />
                </ProtectedRoute>
              } />
              <Route path="/admin/product/:id/edit" element={
                <ProtectedRoute adminOnly>
                  <ProductEdit />
                </ProtectedRoute>
              } />
              <Route path="/admin/product/create" element={
                <ProtectedRoute adminOnly>
                  <ProductCreate />
                </ProtectedRoute>
              } />
              <Route path="/admin/orders" element={
                <ProtectedRoute adminOnly>
                  <AdminOrderList />
                </ProtectedRoute>
              } />
              {/* ADDED: Missing route for admin order details */}
              <Route path="/admin/orders/:id" element={
                <ProtectedRoute adminOnly>
                  <AdminOrderDetail />
                </ProtectedRoute>
              } />
              <Route path="/admin/users" element={
                <ProtectedRoute adminOnly>
                  <AdminUserList />
                </ProtectedRoute>
              } />
              {/* <Route path="/test-order/:id" element={
                <ProtectedRoute adminOnly>
                  <TestOrderDetail />
                </ProtectedRoute>
              } /> */}
              <Route path="/admin/users" element={
                <ProtectedRoute adminOnly>
                  <AdminUserList />
                </ProtectedRoute>
              } />
              <Route path="/order/:id" element={
                <ProtectedRoute>
                  <OrderDetails />
                </ProtectedRoute>
              } />

              <Route path="*" element={<NotFound />} />
            </Routes>
            <Toaster />
          </Router>
        </TooltipProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;