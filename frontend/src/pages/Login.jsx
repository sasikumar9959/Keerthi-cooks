import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    identifier: '',
    password: '',
    address: ''
  });
  const [error, setError] = useState('');
  const { login, register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isLogin) {
        await login(formData.identifier, formData.password);
      } else {
        await register({
          name: formData.name,
          email: formData.identifier,
          mobile: formData.identifier,
          password: formData.password,
          address: formData.address
        });
      }
      navigate('/');
    } catch (err) {
      // Show exact error message from the database/server
      const msg = err.response?.data?.message;
      if (msg) {
        setError(msg);
      } else if (err.code === 'ERR_NETWORK') {
        setError('Cannot connect to server. Make sure the backend is running on port 5000.');
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-cover bg-center z-50"
      style={{ backgroundImage: 'url("https://www.bitesbee.com/wp-content/uploads/2021/09/banner-3.jpg")' }}
    >
      {/* Blurred overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-0"></div>

      {/* Glassmorphism Card */}
      <div
        className="relative z-10 w-full max-w-md mx-4 p-8 rounded-2xl shadow-2xl overflow-hidden"
        style={{
          background: 'rgba(255, 255, 255, 0.12)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.25)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        }}
      >
        {/* Logo / Title */}
        <div className="text-center mb-8">
          <span className="text-5xl">👨‍🍳</span>
          <h1 className="text-3xl font-black text-white mt-2 tracking-tight">
            Keerthi's <span className="text-yellow-400">Cooks</span>
          </h1>
          <p className="text-white/70 text-sm mt-1">
            {isLogin ? 'Sign in to your account' : 'Create your account'}
          </p>
        </div>

        {error && (
          <div className="bg-red-500/30 border border-red-400 text-white p-3 rounded-lg mb-4 text-sm font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" autoComplete="off">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-white/80 mb-1">Full Name</label>
              <input
                type="text" name="name" required={!isLogin}
                onChange={handleChange}
                placeholder="Your full name"
                autoComplete="off"
                spellCheck="false"
                className="w-full px-4 py-3 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-white/80 mb-1">Mobile Number</label>
            <input
              type="text" name="identifier" required
              onChange={handleChange}
              placeholder="Enter Mobile Number"
              autoComplete="off"
              spellCheck="false"
              className="w-full px-4 py-3 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white/80 mb-1">Password</label>
            <input
              type="text" name="password" required
              onChange={handleChange}
              placeholder="••••••••"
              autoComplete="off"
              spellCheck="false"
              className="w-full px-4 py-3 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              style={{ 
                background: 'rgba(255,255,255,0.15)', 
                border: '1px solid rgba(255,255,255,0.25)',
                WebkitTextSecurity: 'disc' 
              }}
            />
          </div>

          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-white/80 mb-1">Delivery Address</label>
              <textarea
                name="address" rows="3"
                onChange={handleChange}
                placeholder="Your delivery address..."
                autoComplete="off"
                spellCheck="false"
                className="w-full px-4 py-3 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400 resize-none"
                style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}
              ></textarea>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-bold text-white text-lg mt-2 hover:-translate-y-1 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
            style={{ background: 'linear-gradient(135deg, #8a1c1c, #c0392b)', boxShadow: '0 4px 15px rgba(138,28,28,0.5)' }}
          >
            {loading ? '⏳ Please wait...' : isLogin ? '🔑 Login' : '🚀 Create Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-white/70">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-yellow-400 font-bold hover:underline"
          >
            {isLogin ? 'Sign up' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
