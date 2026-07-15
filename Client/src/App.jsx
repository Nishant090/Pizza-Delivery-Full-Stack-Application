import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom'
import Login from './pages/user/Login.jsx'
import Register from './pages/user/Register.jsx'
import { useDispatch } from 'react-redux'
import VerifyEmail from './pages/user/VerifyEmail';
import { checkAuth } from './store/authSlice'
import { checkAdminAuth } from './store/adminAuthSlice';
import './App.css'
import ProtectedRoute from './routes/ProtectedRoute';
import Navbar from './components/common/Navbar.jsx';
import Dashboard from './pages/user/Dashboard.jsx';
import BuildPizza from './pages/user/BuildPizza.jsx';
import Cart from './pages/user/Cart';
import Checkout from './pages/user/Checkout';
import AdminRoute from './routes/AdminRoute';
import AdminLogin from './pages/admin/AdminLogin'
import Inventory from './pages/admin/Inventory';
import AdminOrders from './pages/admin/Orders';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';



function App() {

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(checkAuth())
    dispatch(checkAdminAuth());
  }, [dispatch])

  return (
    <>
       <Navbar />

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-email/:token" element={<VerifyEmail />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />

        <Route
          path="/build-pizza"
          element={
            <ProtectedRoute>
              <BuildPizza />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />

        //Admin//
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/inventory"
          element={
            <AdminRoute>
              <Inventory />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/orders"
          element={
            <AdminRoute>
              <AdminOrders />
            </AdminRoute>
          }
        />
      </Routes>
    </>


  )
}

export default App;