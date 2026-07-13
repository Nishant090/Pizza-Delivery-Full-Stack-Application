import { useEffect } from 'react';
import {Routes,Route} from 'react-router-dom'
import Login from './pages/user/Login.jsx'
import Register from './pages/user/Register.jsx'
import {useDispatch} from 'react-redux'
import VerifyEmail from './pages/user/VerifyEmail';
import {checkAuth} from './store/authSlice'
import './App.css'
import ProtectedRoute from './routes/ProtectedRoute';

const Dashboard=()=><p className="p-6">Dashboard (placeholder)</p>;

function App() {

   const dispatch= useDispatch()

   useEffect(() => {
      dispatch(checkAuth())
   }, [dispatch])

  return(
    <Routes>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/verify-email/:token" element={<VerifyEmail/>} />
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard/>
        </ProtectedRoute>
        }/>
    </Routes>


  )
}

export default App;