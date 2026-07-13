import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axiosInstance from '../../api/axiosInstance';

const VerifyEmail = () => {
 
  const { token } = useParams();
  const [status, setStatus] = useState('verifying'); // 'verifying' | 'success' | 'error'
  const [message, setMessage] = useState('');

  useEffect(() => {
    const verify = async () => {
      try {
        // hits your backend's GET /api/auth/verify-email/:token route
        const res = await axiosInstance.get(`/auth/verify-email/${token}`);
        setStatus('success');
        setMessage(res.data.message);
      } catch (err) {
        setStatus('error');
        setMessage(err.response?.data?.message || 'Verification failed');
      }
    };
    verify();
  }, [token]); // re-run if the token in the URL ever changes

  return (
    <div className="mx-auto max-w-sm p-6 text-center">
      {status === 'verifying' && <p>Verifying your email...</p>}
      {status === 'success' && (
        <>
          <p className="text-green-600">{message}</p>
          <Link to="/login" className="mt-4 inline-block text-orange-600 underline">
            Go to Login
          </Link>
        </>
      )}
      {status === 'error' && (
        <>
          <p className="text-red-600">{message}</p>
          <Link to="/register" className="mt-4 inline-block text-orange-600 underline">
            Back to Register
          </Link>
        </>
      )}
    </div>
  );
};

export default VerifyEmail;