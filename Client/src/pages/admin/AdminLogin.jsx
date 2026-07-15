import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { adminLogin } from '../../store/adminAuthSlice';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const dispatch = useDispatch();
  const { error } = useSelector((state) => state.adminAuth);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await dispatch(adminLogin({ email, password })).unwrap();
      navigate('/admin/dashboard');
    } catch (err) {
      // error already captured in Redux state via adminLogin.rejected
    } finally {
      setSubmitting(false);
    }
  };

  return (
    // Deliberately different visual treatment (dark background) from
    // the user Login page — a small, real-world habit: making the admin
    // area LOOK distinct helps prevent someone from confusing which
    // system they're logged into at a glance, especially with two tabs open.
    <div className="flex min-h-screen items-center justify-center bg-neutral-900">
      <div className="w-full max-w-sm rounded bg-white p-8">
        <h2 className="mb-1 text-2xl font-bold">Admin Login</h2>
        <p className="mb-6 text-sm text-neutral-500">Restricted access</p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="rounded border border-neutral-300 px-3 py-2"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="rounded border border-neutral-300 px-3 py-2"
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="rounded bg-neutral-900 py-2 font-medium text-white hover:bg-neutral-800 disabled:opacity-50"
          >
            {submitting ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;