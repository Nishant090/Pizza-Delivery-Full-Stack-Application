import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom'
import Login from './pages/user/Login.jsx'
import Register from './pages/user/Register.jsx'
import { useDispatch } from 'react-redux'
import VerifyEmail from './pages/user/VerifyEmail';
import { checkAuth } from './store/authSlice'
import './App.css'
import ProtectedRoute from './routes/ProtectedRoute';
import Navbar from './components/common/Navbar.jsx';
import Dashboard from './pages/user/Dashboard.jsx';
import BuildPizza from './pages/user/BuildPizza.jsx';


function App() {

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(checkAuth())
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
      </Routes>
    </>


  )
}

export default App;