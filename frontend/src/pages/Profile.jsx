import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiUser, FiMapPin, FiLogOut, FiPackage, FiClock, FiCheckCircle } from 'react-icons/fi';

const trackingSteps = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered'];

const getStatusIndex = (status) => {
  const s = (status || '').toLowerCase();
  if (s.includes('deliver')) return 3;
  if (s.includes('out') || s.includes('dispatch')) return 2;
  if (s.includes('prepar') || s.includes('cook')) return 1;
  return 0;
};

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    // Fetch real orders from MySQL database
    const fetchOrders = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/orders/user/${user.email}`);
        setOrders(res.data);
      } catch (err) {
        console.error('Failed to fetch DB orders, falling back to local:', err);
        // Fallback to offline orders if DB call fails
        const savedOrders = localStorage.getItem('localOrders');
        setOrders(savedOrders ? JSON.parse(savedOrders) : []);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="max-w-6xl mx-auto pb-20 pt-8">
      <div className="flex flex-col md:flex-row gap-8 px-4">
        {/* Sidebar Profile Info */}
        <div className="md:w-1/3">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center sticky top-24">
            <div className="w-32 h-32 bg-gradient-to-br from-brand-secondary to-yellow-100 text-brand-primary rounded-full flex items-center justify-center text-5xl font-black mx-auto mb-6 shadow-inner relative">
              <span className="absolute inset-2 border-2 border-white/50 rounded-full"></span>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-1">{user.name}</h2>
            <p className="text-slate-500 font-medium mb-8 bg-slate-50 inline-block px-4 py-1 rounded-full">{user.email || user.mobile}</p>

            <div className="text-left mb-8 bg-slate-50 p-5 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-sm text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
                <FiMapPin className="text-brand-primary" /> Delivery Details
              </h3>
              <p className="text-slate-600 leading-relaxed font-medium">
                {user.address || 'No address saved yet. Update during your next checkout.'}
              </p>
            </div>

            <button
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-700 py-4 rounded-xl font-bold hover:bg-red-50 hover:text-red-600 transition-all shadow-sm"
            >
              <FiLogOut /> Logout Securely
            </button>
          </div>
        </div>

        {/* Orders History */}
        <div className="md:w-2/3">
          <div className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
            <div className="flex items-center gap-3 mb-8 border-b border-slate-100 pb-6">
              <div className="p-3 bg-brand-primary/10 rounded-xl text-brand-primary">
                <FiPackage size={24} />
              </div>
              <div>
                <h2 className="text-3xl font-black text-slate-900">Order History</h2>
                <p className="text-slate-500 font-medium">Review your past culinary delights</p>
              </div>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary mb-4"></div>
                <p className="font-medium animate-pulse">Loading your orders...</p>
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300 shadow-sm">
                  <FiClock size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-700 mb-2">No orders found</h3>
                <p className="text-slate-500 mb-6">Looks like you haven't placed any orders yet.</p>
                <button onClick={() => navigate('/')} className="px-6 py-2 bg-brand-primary text-white rounded-lg font-bold hover:bg-brand-secondary transition-colors">Start Browsing</button>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map((order) => (
                  <div key={order.id} className="border border-slate-100 rounded-2xl p-6 hover:shadow-md transition-all group bg-white relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-brand-secondary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex justify-between items-center mb-5 border-b border-slate-50 pb-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-slate-100 px-3 py-1.5 rounded-lg font-mono font-bold text-slate-700">
                          #{order.id.toString().slice(-6)}
                        </div>
                        <span className="text-sm font-medium text-slate-500 flex items-center gap-1">
                          <FiClock size={14} />
                          {new Date(order.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                        </span>
                      </div>
                      <span className={`text-xs px-3 py-1.5 rounded-lg font-bold uppercase tracking-wider flex items-center gap-1
                        ${(order.order_status || order.status)?.toLowerCase() === 'delivered' ? 'bg-green-100 text-green-700' :
                          (order.order_status || order.status)?.toLowerCase() === 'preparing' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-blue-100 text-blue-700'}`}
                      >
                        <FiCheckCircle size={14} /> {order.order_status || order.status || 'Pending'}
                      </span>
                    </div>

                    <div className="mb-5 space-y-2">
                      {(typeof order.items === 'string' ? JSON.parse(order.items) : order.items).map((item, idx) => (
                        <div key={idx} className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-sm">
                          <div className="flex items-center gap-3 font-medium text-slate-700">
                            <span className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-500 font-bold border border-slate-100">
                              {item.quantity}x
                            </span>
                            <span>{item.name}</span>
                          </div>
                          <span className="font-bold text-slate-600 mt-1 sm:mt-0 pl-11 sm:pl-0">₹{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    {/* Order Tracking Progress */}
                    <div className="mb-6 mt-8 px-2 sm:px-6">
                      <div className="relative">
                        <div className="absolute left-0 top-3 w-full h-1 bg-slate-100 rounded-full"></div>
                        <div
                          className="absolute left-0 top-3 h-1 bg-brand-primary rounded-full transition-all duration-1000"
                          style={{ width: `${(getStatusIndex(order.order_status || order.status) / (trackingSteps.length - 1)) * 100}%` }}
                        ></div>

                        <div className="relative flex justify-between z-10">
                          {trackingSteps.map((step, index) => {
                            const currentIndex = getStatusIndex(order.order_status || order.status);
                            const isActive = index <= currentIndex;
                            return (
                              <div key={step} className="flex flex-col items-center">
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center outline outline-4 outline-white transition-colors duration-500
                                  ${isActive ? 'bg-brand-primary shadow-sm' : 'bg-slate-200'}`}
                                >
                                  {isActive && <div className="w-2 h-2 bg-white rounded-full"></div>}
                                </div>
                                <span className={`text-[10px] sm:text-xs mt-3 font-bold uppercase tracking-wider text-center max-w-[60px] sm:max-w-none leading-tight sm:leading-normal transition-colors duration-500
                                  ${isActive ? 'text-brand-primary' : 'text-slate-400'}`}>
                                  {step}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-dashed border-slate-200">
                      <span className="text-slate-500 font-medium">Total Paid</span>
                      <span className="text-2xl font-black text-brand-primary">₹{Number(order.total_amount || order.totalAmount).toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
