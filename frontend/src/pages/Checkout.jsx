import React, { useState, useContext, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { foodData } from '../data/foodData';

const Checkout = () => {
  const { user } = useContext(AuthContext);
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    address: user?.address || '',
    pincode: '',
    landmark: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [upiId, setUpiId] = useState('');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [mapLocation, setMapLocation] = useState(null);
  const [locationError, setLocationError] = useState('');
  const [locationLoading, setLocationLoading] = useState(true);
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);

  const subtotal = cart.reduce((sum, item) => {
    const food = foodData.find(f => f.id === item.foodId);
    let price = food?.price || 0;
    if (item.portion === 'Couple') price = Math.round(price * 1.8);
    else if (item.portion === 'Family') price = Math.round(price * 2.5);
    return sum + (price * item.quantity);
  }, 0);
  const tax = Math.round(subtotal * 0.05); // 5% mock tax
  const totalAmount = subtotal + tax;

  // Get real-time GPS location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setMapLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setLocationLoading(false);
        },
        (err) => {
          setLocationError('Location access denied. Showing default location.');
          setMapLocation({ lat: 16.5062, lng: 80.6480 }); // Vijayawada default
          setLocationLoading(false);
        },
        { enableHighAccuracy: true, timeout: 8000 }
      );
    } else {
      setLocationError('Geolocation not supported.');
      setMapLocation({ lat: 16.5062, lng: 80.6480 });
      setLocationLoading(false);
    }
  }, []);

  // Load Leaflet map once location is ready
  useEffect(() => {
    if (!mapLocation || !mapRef.current) return;
    if (mapInstanceRef.current) return; // Already initialized

    // Dynamically load Leaflet CSS and JS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(link);

    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.onload = () => {
      const L = window.L;
      const map = L.map(mapRef.current).setView([mapLocation.lat, mapLocation.lng], 15);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
      }).addTo(map);

      const customIcon = L.divIcon({
        html: `<div style="background:#8a1c1c;width:20px;height:20px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.4)"></div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 20],
        className: '',
      });

      const marker = L.marker([mapLocation.lat, mapLocation.lng], { icon: customIcon })
        .addTo(map)
        .bindPopup('📍 Your Delivery Location')
        .openPopup();

      markerRef.current = marker;
      mapInstanceRef.current = map;

      // Click on map to change delivery pin
      map.on('click', (e) => {
        marker.setLatLng(e.latlng);
        marker.openPopup();
        setMapLocation({ lat: e.latlng.lat, lng: e.latlng.lng });
      });
    };
    document.head.appendChild(script);
  }, [mapLocation]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validatePayment = () => {
    if (paymentMethod === 'upi') {
      if (!upiId.includes('@')) return 'Please enter a valid UPI ID (e.g. name@upi)';
    }
    if (paymentMethod === 'card') {
      if (cardDetails.number.replace(/\s/g,'').length < 16) return 'Please enter a valid 16-digit card number';
      if (!cardDetails.expiry) return 'Please enter card expiry date';
      if (cardDetails.cvv.length < 3) return 'Please enter a valid CVV';
      if (!cardDetails.name) return 'Please enter name on card';
    }
    return null;
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!form.address || !form.pincode) {
      alert('Please fill in address and pincode.');
      return;
    }
    const payErr = validatePayment();
    if (payErr) { alert(payErr); return; }

    setLoading(true);
    try {
      // Build order items list
      const orderItems = cart.map(c => {
        const mFood = foodData.find(f => f.id === c.foodId);
        let currentPrice = mFood?.price || 0;
        if (c.portion === 'Couple') currentPrice = Math.round(currentPrice * 1.8);
        else if (c.portion === 'Family') currentPrice = Math.round(currentPrice * 2.5);
        
        const portionLabel = c.portion && c.portion !== 'Single' ? ` (${c.portion})` : '';
        return { name: (mFood?.name || 'Unknown') + portionLabel, price: currentPrice, quantity: c.quantity };
      });

      // ✅ Save order to MySQL database
      await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/orders`, {
        fullname: user?.name || 'Guest',
        address: form.address,
        pincode: form.pincode,
        landmark: form.landmark || '',
        paymentMethod: paymentMethod.toUpperCase(),
        totalAmount: totalAmount,
        items: orderItems
      });

      // Also save locally for profile page display
      const savedOrders = JSON.parse(localStorage.getItem('localOrders') || '[]');
      const newOrder = {
        id: Date.now(),
        totalAmount,
        paymentMethod,
        status: 'Preparing 🍳',
        address: `${form.address}, ${form.landmark ? form.landmark + ', ' : ''}${form.pincode}`,
        location: mapLocation,
        createdAt: new Date().toISOString(),
        items: orderItems
      };
      savedOrders.unshift(newOrder);
      localStorage.setItem('localOrders', JSON.stringify(savedOrders));

      // 📱 Handle UPI Deep Linking (PhonePe/GPay)
      if (paymentMethod === 'upi') {
        const merchantUpi = "9959877084@ybl";
        const merchantName = "Keerthi Cooks";
        const transactionNote = `Food%20Order%20${newOrder.id}`;
        
        // Construct standard UPI deep link
        const upiLink = `upi://pay?pa=${merchantUpi}&pn=${encodeURIComponent(merchantName)}&am=${totalAmount}&cu=INR&tn=${transactionNote}`;
        
        // Attempt to redirect to UPI app
        window.location.href = upiLink;
        
        // Give some time for the app to open
        alert('Redirecting to PhonePe / UPI app. Please complete the payment of ₹' + totalAmount);
      }

      clearCart();
      setSuccess(true);
      setTimeout(() => navigate('/profile'), 3000);
    } catch (err) {
      console.error('Order error:', err);
      alert(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-20">
        <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold mb-4 text-slate-800">Order Placed Successfully! 🎉</h2>
        <p className="text-slate-500 mb-2">Your delicious food is being prepared.</p>
        <p className="text-sm text-slate-400">Redirecting to your profile in 3 seconds...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 pb-16">
      {/* ── LEFT: Form ── */}
      <div className="lg:w-1/2 space-y-6">
        {/* Delivery Details */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h2 className="text-xl font-bold mb-5 text-slate-800 flex items-center gap-2">
            📦 Delivery Details
          </h2>
          <form onSubmit={handleCheckout} id="checkoutForm" className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
              <input readOnly value={user?.name || 'Guest User'}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl bg-slate-50 text-slate-500 cursor-not-allowed" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Delivery Address *</label>
              <textarea name="address" rows="3" required value={form.address} onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none resize-none"
                placeholder="House No., Street, Area..." />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Pincode *</label>
                <input type="text" name="pincode" required maxLength="6" value={form.pincode} onChange={handleChange}
                  className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
                  placeholder="e.g. 521356" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Landmark</label>
                <input type="text" name="landmark" value={form.landmark} onChange={handleChange}
                  className="w-full px-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
                  placeholder="Near, Opp. to..." />
              </div>
            </div>
          </form>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h2 className="text-xl font-bold mb-5 text-slate-800 flex items-center gap-2">
            💳 Payment Method
          </h2>
          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { id: 'cod', label: '💵 Cash on Delivery', short: 'COD' },
              { id: 'upi', label: '📱 UPI', short: 'UPI' },
              { id: 'card', label: '💳 Card', short: 'Card' },
            ].map(m => (
              <button key={m.id} type="button"
                onClick={() => setPaymentMethod(m.id)}
                className={`py-3 px-2 rounded-xl border-2 font-semibold text-sm transition-all ${
                  paymentMethod === m.id
                    ? 'border-brand-primary bg-red-50 text-brand-primary shadow-sm'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* COD */}
          {paymentMethod === 'cod' && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
              <p className="text-green-700 font-semibold">✅ Pay in cash when your order arrives.</p>
              <p className="text-green-600 text-sm mt-1">No advance payment required.</p>
            </div>
          )}

          {/* UPI */}
          {paymentMethod === 'upi' && (
            <div className="space-y-4">
              <p className="text-sm text-slate-500 font-medium italic">🚀 Choose an app to pay instantly:</p>
              
              <div className="grid grid-cols-2 gap-4">
                {/* PhonePe Button */}
                <button 
                  type="button" 
                  onClick={() => {
                    setUpiId('9959877084@ybl');
                    handleCheckout({ preventDefault: () => {} });
                  }}
                  className="flex flex-col items-center justify-center p-4 border-2 border-slate-100 rounded-2xl hover:border-[#6739b7] hover:bg-[#6739b7]/5 transition-all group"
                >
                  <img src="https://upload.wikimedia.org/wikipedia/commons/7/71/PhonePe_Logo.svg" alt="PhonePe" className="h-6 object-contain mb-3 mt-2 group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">PhonePe</span>
                </button>

                {/* Google Pay Button */}
                <button 
                  type="button" 
                  onClick={() => {
                    setUpiId('9959877084@ybl');
                    handleCheckout({ preventDefault: () => {} });
                  }}
                  className="flex flex-col items-center justify-center p-4 border-2 border-slate-100 rounded-2xl hover:border-[#4285F4] hover:bg-[#4285F4]/5 transition-all group"
                >
                  <img src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg" alt="GPay" className="h-4 object-contain mb-3 mt-3 group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Google Pay</span>
                </button>
              </div>

              <div className="pt-2 border-t border-dashed border-slate-200">
                <p className="text-[10px] text-slate-400 text-center uppercase tracking-widest font-black">or enter UPI ID manually</p>
                <input type="text" value={upiId} onChange={e => setUpiId(e.target.value)}
                  className="w-full px-4 py-3 mt-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none text-sm"
                  placeholder="yourname@upi / yourname@ybl" />
              </div>
            </div>
          )}

          {/* Card */}
          {paymentMethod === 'card' && (
            <div className="space-y-3">
              <input type="text" placeholder="Name on Card"
                value={cardDetails.name}
                onChange={e => setCardDetails({ ...cardDetails, name: e.target.value })}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none" />
              <input type="text" placeholder="Card Number (16 digits)" maxLength="19"
                value={cardDetails.number}
                onChange={e => {
                  const val = e.target.value.replace(/\D/g, '').slice(0, 16);
                  const formatted = val.match(/.{1,4}/g)?.join(' ') || val;
                  setCardDetails({ ...cardDetails, number: formatted });
                }}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none tracking-widest" />
              <div className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="MM/YY" maxLength="5"
                  value={cardDetails.expiry}
                  onChange={e => {
                    let val = e.target.value.replace(/\D/g, '').slice(0, 4);
                    if (val.length > 2) val = val.slice(0, 2) + '/' + val.slice(2);
                    setCardDetails({ ...cardDetails, expiry: val });
                  }}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none" />
                <input type="password" placeholder="CVV" maxLength="3"
                  value={cardDetails.cvv}
                  onChange={e => setCardDetails({ ...cardDetails, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none" />
              </div>
            </div>
          )}
        </div>

        {/* Place Order Button */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <div className="flex justify-between mb-4">
            <span className="text-slate-600">Subtotal</span>
            <span className="font-semibold text-slate-800">₹{subtotal}</span>
          </div>
          <div className="flex justify-between mb-4">
            <span className="text-slate-600">Delivery Partner Fee</span>
            <span className="text-green-700 bg-green-50 px-2 py-0.5 rounded text-sm font-bold">FREE</span>
          </div>
          <div className="flex justify-between mb-4">
            <span className="text-slate-600">Taxes & Charges (5%)</span>
            <span className="font-semibold text-slate-800">₹{tax}</span>
          </div>
          <div className="flex justify-between text-xl font-bold border-t pt-4 mb-6">
            <span>To Pay</span>
            <span className="text-brand-primary text-3xl font-black">₹{totalAmount}</span>
          </div>
          <button form="checkoutForm" type="submit" disabled={loading}
            className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-red-800 transition-all hover:-translate-y-1 shadow-lg disabled:opacity-60">
            {loading ? '⏳ Placing Order...' : `✅ Place Order — ₹${totalAmount}`}
          </button>
        </div>
      </div>

      {/* ── RIGHT: Real Map ── */}
      <div className="lg:w-1/2">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden sticky top-24">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              🗺️ Delivery Location
            </h2>
            {mapLocation && (
              <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse inline-block"></span>
                Live GPS
              </span>
            )}
          </div>

          {locationLoading ? (
            <div className="h-96 flex flex-col items-center justify-center text-slate-400">
              <div className="w-12 h-12 border-4 border-brand-primary border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="font-medium">Detecting your location...</p>
            </div>
          ) : (
            <>
              {locationError && (
                <div className="bg-yellow-50 border-b border-yellow-200 p-3 text-yellow-700 text-sm text-center">
                  ⚠️ {locationError}
                </div>
              )}
              <div ref={mapRef} style={{ height: '400px', width: '100%' }}></div>
              <div className="p-4 bg-slate-50 border-t border-slate-100 text-sm text-slate-500 text-center">
                📍 Click anywhere on the map to update delivery pin
              </div>
            </>
          )}

          {/* Estimated delivery */}
          <div className="p-4 grid grid-cols-3 gap-3 border-t border-slate-100 text-center">
            <div>
              <p className="text-2xl font-black text-brand-primary">30</p>
              <p className="text-xs text-slate-500 font-medium">Min ETA</p>
            </div>
            <div>
              <p className="text-2xl font-black text-green-600">FREE</p>
              <p className="text-xs text-slate-500 font-medium">Delivery</p>
            </div>
            <div>
              <p className="text-2xl font-black text-blue-600">⭐ 4.8</p>
              <p className="text-xs text-slate-500 font-medium">Rating</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
