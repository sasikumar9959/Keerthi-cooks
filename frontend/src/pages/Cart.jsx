import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { foodData } from '../data/foodData';
import { FiTrash2, FiShoppingBag, FiShield, FiArrowRight } from 'react-icons/fi';

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  // Populate actual food data instead of relying on Cart backend join
  const populatedCart = cart.map(item => {
    const food = foodData.find(f => f.id === item.foodId) || { name: 'Item not found', price: 0, image: '' };
    let currentPrice = food.price || 0;
    if (item.portion === 'Couple') currentPrice = Math.round(currentPrice * 1.8);
    else if (item.portion === 'Family') currentPrice = Math.round(currentPrice * 2.5);
    
    return { ...item, food, currentPrice };
  });

  const subtotal = populatedCart.reduce((sum, item) => sum + (item.currentPrice * item.quantity), 0);
  const tax = Math.round(subtotal * 0.05); // 5% mock tax
  const totalAmount = subtotal + tax;

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center py-20 px-4">
        <div className="w-40 h-40 mb-8 bg-red-50 rounded-full flex items-center justify-center text-brand-primary">
          <FiShoppingBag size={80} strokeWidth={1} />
        </div>
        <h2 className="text-4xl font-black mb-4 text-slate-800">Your cart is hungry!</h2>
        <p className="text-slate-500 text-lg mb-8 text-center max-w-md">Looks like you haven't added any of our delicious meals yet. Discover authentic flavors now.</p>
        <Link to="/" className="flex items-center gap-2 px-8 py-4 bg-brand-primary text-white text-lg font-bold rounded-xl hover:bg-red-800 transition-colors shadow-lg shadow-red-900/20 transform hover:-translate-y-1">
          Explore Menu <FiArrowRight />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <div className="flex items-center gap-4 mb-10 pb-6 border-b border-slate-200">
        <div className="w-12 h-12 bg-red-50 text-brand-primary rounded-xl flex items-center justify-center">
          <FiShoppingBag size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-black text-slate-900">Your Shopping Cart</h1>
          <p className="text-slate-500 font-medium">{populatedCart.length} {populatedCart.length === 1 ? 'item' : 'items'} in your cart</p>
        </div>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left: Cart Items */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            {/* Header */}
            <div className="hidden sm:flex items-center justify-between p-6 bg-slate-50 border-b border-slate-100 text-sm font-bold text-slate-500 uppercase tracking-wider">
              <div className="w-1/2">Product Details</div>
              <div className="w-1/4 text-center">Quantity</div>
              <div className="w-1/4 text-right">Total Price</div>
            </div>
            
            {/* Items */}
            {populatedCart.map((item) => {
              return (
                <div key={item.id} className="flex flex-col sm:flex-row items-center justify-between p-6 border-b border-slate-50 last:border-0 hover:bg-slate-50/30 transition-colors group">
                  <div className="flex items-center space-x-6 w-full sm:w-1/2 mb-6 sm:mb-0">
                    <div className="w-28 h-28 bg-slate-100 rounded-2xl overflow-hidden flex-shrink-0 shadow-sm relative">
                      <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors z-10"></div>
                      {item.food.image && <img src={item.food.image} alt={item.food.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />}
                    </div>
                    <div>
                      <h3 className="font-bold text-xl text-slate-800 mb-2 line-clamp-2">
                        {item.food.name}
                        {item.portion && item.portion !== 'Single' && (
                          <span className="text-sm font-medium text-brand-primary ml-2 py-0.5 px-2 bg-red-50 rounded-md whitespace-nowrap">({item.portion})</span>
                        )}
                      </h3>
                      <p className="text-brand-primary font-black text-lg">₹{item.currentPrice}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between w-full sm:w-1/2">
                    <div className="w-1/2 flex justify-center">
                      <span className="bg-slate-100 px-5 py-2.5 rounded-xl font-bold text-slate-700 shadow-inner">
                         Qty: {item.quantity}
                      </span>
                    </div>
                    <div className="w-1/2 flex items-center justify-end space-x-6">
                      <span className="text-2xl font-black text-slate-800">₹{item.currentPrice * item.quantity}</span>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="p-3.5 text-red-400 hover:text-white hover:bg-red-500 bg-red-50 rounded-2xl transition-all shadow-sm hover:shadow-md transform hover:scale-105"
                        title="Remove item"
                      >
                        <FiTrash2 size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Right: Summary */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-3xl p-8 border border-slate-100 sticky top-24 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <h3 className="text-2xl font-black text-slate-900 mb-8 pb-4 border-b border-slate-100">Order Summary</h3>
            
            <div className="space-y-5 mb-8">
              <div className="flex justify-between items-center text-slate-600 font-medium">
                <span>Subtotal</span>
                <span className="font-bold text-slate-900 text-lg">₹{subtotal}</span>
              </div>
              <div className="flex justify-between items-center text-slate-600 font-medium">
                <span>Delivery Partner Fee</span>
                <span className="font-bold text-green-600 bg-green-50 px-3 py-1 rounded-lg">FREE</span>
              </div>
              <div className="flex justify-between items-center text-slate-600 font-medium">
                <span>Taxes & Charges (5%)</span>
                <span className="font-bold text-slate-900 text-lg">₹{tax}</span>
              </div>
            </div>
            
            <div className="bg-slate-50 p-6 rounded-2xl mb-8 border border-slate-100">
               <div className="flex justify-between items-center">
                 <span className="text-lg font-bold text-slate-800">To Pay</span>
                 <span className="text-4xl font-black text-brand-primary">₹{totalAmount}</span>
               </div>
            </div>
            
            <button 
              onClick={() => navigate('/checkout')}
              className="w-full flex items-center justify-center gap-2 bg-brand-primary text-white py-5 rounded-2xl font-bold text-xl hover:bg-red-800 transition-all shadow-[0_0_20px_rgba(138,28,28,0.3)] hover:shadow-[0_0_30px_rgba(138,28,28,0.5)] transform hover:-translate-y-1"
            >
              Proceed to Checkout <FiArrowRight strokeWidth={3} />
            </button>
            
            <div className="mt-8 flex items-center justify-center gap-3 text-sm font-medium text-slate-500 bg-slate-50 p-4 rounded-xl border border-slate-100">
              <FiShield size={20} className="text-green-600" />
              <span>Safe and Secure Payments</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
