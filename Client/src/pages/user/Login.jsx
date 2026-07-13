import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate,Link } from "react-router-dom"
import { login } from "../../store/authSlice"

const Login = () => {

 const [email,setEmail]=useState('')
 const [password,setPassword]=useState('')
 const [submitting ,setSubmitting]=useState(false)

 const dispatch= useDispatch()
 const {error}= useSelector((state)=>state.auth)
 const navigate=useNavigate()


  const handleSubmit= async(e)=>{
    e.preventDefault()
    setSubmitting(true)

    try{
      await dispatch(login({email,password})).unwrap()
      navigate('/dashboard')
    }catch(error){
      error
    }finally{
      setSubmitting(false)
    }
  }

  return (
     <div className="mx-auto max-w-sm p-6">
      <h2 className="mb-6 text-2xl font-bold">Login</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="rounded border border-neutral-300 px-3 py-2" />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required className="rounded border border-neutral-300 px-3 py-2" />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" disabled={submitting} className="rounded bg-orange-500 py-2 font-medium text-white hover:bg-orange-600 disabled:opacity-50">
          {submitting ? 'Logging in...' : 'Login'}
        </button>
      </form>
      <p className="mt-4 text-sm">
        Don't have an account? <Link to="/register" className="text-orange-600 underline">Register</Link>
      </p>
    </div>
  )
}

export default Login