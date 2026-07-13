import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { register } from '../../store/authSlice';

const Register = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const dispatch = useDispatch();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const message = await dispatch(register(formData)).unwrap();
      setSuccessMessage(message);
    } catch (err) {
      setError(err || 'Registration failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (successMessage) {
    return <p className="mx-auto max-w-sm p-6 text-center">{successMessage}</p>;
  }

  return (
    <div className="mx-auto max-w-sm p-6">
      <h2 className="mb-6 text-2xl font-bold">Register</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input name="username" placeholder="Name" value={formData.username} onChange={handleChange} required className="rounded border border-neutral-300 px-3 py-2" />
        <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required className="rounded border border-neutral-300 px-3 py-2" />
        <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} required minLength={6} className="rounded border border-neutral-300 px-3 py-2" />
        {error && <p className="text-sm text-red-600">{error}</p>}
        {successMessage && <p className="text-sm text-green-600">{successMessage}</p>}
        <button type="submit" disabled={submitting} className="rounded bg-orange-500 py-2 font-medium text-white hover:bg-orange-600 disabled:opacity-50">
          {submitting ? 'Registering...' : 'Register'}
        </button>
      </form>
      <p className="mt-4 text-sm">
        Already have an account? <Link to="/login" className="text-orange-600 underline">Login</Link>
      </p>
    </div>
  );
};

export default Register;