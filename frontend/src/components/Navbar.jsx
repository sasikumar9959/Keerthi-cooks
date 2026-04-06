import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiUser, FiSearch, FiUserPlus } from 'react-icons/fi';
import { FaUserCircle } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();

  const searchPhrases = ['Search for biryani...', 'Search for pizza...', 'Search for dosa...', 'Search for pasta...', 'Search for desserts...'];
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  React.useEffect(() => {
    const intervalId = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % searchPhrases.length);
    }, 2000);
    return () => clearInterval(intervalId);
  }, []);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      // Very basic search routing
      navigate(`/category/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };

  return (
    <nav className="bg-gradient-to-r from-[#4a0b0b] via-[#8a1c1c] to-[#4a0b0b] text-[#ffebcd] shadow-lg sticky top-0 z-50 border-b border-[#a82525]">
      <div className="container mx-auto px-4 py-3 flex flex-wrap justify-between items-center gap-y-4">
        <Link to="/" className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <span className="text-3xl">👨‍🍳</span>
          <span className="text-white">Keerthi's</span> Cooks
        </Link>

        <form onSubmit={handleSearch} className="flex-grow max-w-md mx-6 hidden md:flex relative">
          <input
            type="text"
            placeholder={searchPhrases[placeholderIndex]}
            className="w-full px-4 py-2 rounded-full text-slate-800 focus:outline-none transition-all placeholder-transition"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="absolute right-2 top-2 text-slate-500 hover:text-brand-primary">
            <FiSearch className="w-5 h-5" />
          </button>
        </form>

        <div className="flex items-center space-x-6">
          <Link to="/category/biryani" className="hidden lg:block hover:text-[#ffebcd] transition-colors">Menu</Link>
          <Link to="/cart" className="relative hover:text-[#ffebcd] transition-colors">
            <FiShoppingCart className="w-6 h-6" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-xs text-black w-5 h-5 flex items-center justify-center rounded-full font-bold">
                {totalItems}
              </span>
            )}
          </Link>
          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center space-x-1 hover:text-yellow-400 transition-all focus:outline-none"
              >
                <div className="w-7 h-7 rounded-full bg-[#8a1c1c] text-[#ffebcd] flex items-center justify-center shadow-inner border border-[#a82525] transition-transform hover:scale-105">
                  <FaUserCircle className="w-5 h-5" />
                </div>
                <span className="hidden md:block text-xs font-black ml-1 text-white tracking-tight uppercase">{user.name.split(' ')[0]}</span>
              </button>

              {/* Profile Dropdown Toggleable on Click */}
              {showProfile && (
                <>
                  {/* Invisible backdrop to click away */}
                  <div className="fixed inset-0 z-40" onClick={() => setShowProfile(false)}></div>

                  <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-2xl py-4 z-50 border border-slate-100 overflow-hidden animate-in fade-in zoom-in duration-200">
                    <div className="px-5 py-3 bg-gradient-to-r from-red-50 to-orange-50 border-b border-red-100 mb-2">
                      <p className="text-[10px] font-black text-red-400 uppercase tracking-[0.2em] mb-1">My Account</p>
                      <p className="text-base font-black text-slate-800 truncate">{user.name}</p>
                      <p className="text-xs font-medium text-slate-500 truncate">{user.email || 'Premium Member'}</p>
                    </div>

                    <div className="px-2 space-y-1">
                      <Link
                        to="/profile"
                        onClick={() => setShowProfile(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:bg-red-50 rounded-xl transition-colors group"
                      >
                        <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all">
                          📊
                        </span>
                        <div>
                          <p className="font-bold">Order History</p>
                          <p className="text-[10px] text-slate-400">View your past food orders</p>
                        </div>
                      </Link>

                      <button
                        onClick={() => {
                          logout();
                          setShowProfile(false);
                          navigate('/');
                        }}
                        className="flex items-center gap-3 w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors group"
                      >
                        <span className="w-8 h-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center group-hover:bg-red-500 group-hover:text-white transition-all">
                          🚪
                        </span>
                        <div>
                          <p className="font-bold">Logout</p>
                          <p className="text-[10px] text-red-300">Sign out of your account</p>
                        </div>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <Link to="/login" className="px-4 py-2 bg-[#ffebcd] text-[#8a1c1c] text-sm font-bold rounded-lg hover:bg-white transition-colors">
              Login
            </Link>
          )}
        </div>
      </div>
      {/* Mobile Search */}
      <div className="container mx-auto px-4 pb-3 md:hidden">
        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            placeholder={searchPhrases[placeholderIndex]}
            className="w-full px-4 py-2 rounded-full text-slate-800 focus:outline-none text-sm transition-all placeholder-transition"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </form>
      </div>
    </nav>
  );
};

export default Navbar;
