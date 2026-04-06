import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { foodData } from '../data/foodData';
import { CartContext } from '../context/CartContext';
import FoodCard from '../components/FoodCard';

const FoodDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [food, setFood] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useContext(CartContext);
  const [adding, setAdding] = useState(false);
  const [portion, setPortion] = useState('Single');

  useEffect(() => {
    const item = foodData.find(f => f.id === Number(id));
    if (item) {
      setFood(item);
      window.scrollTo(0, 0); // Scroll to top when viewing new food
    } else {
      // Mock fallback if id is corrupted
      setFood({ 
        id: Number(id), 
        name: 'Special Item', 
        price: 249, 
        rating: 4.9, 
        description: 'A grand feast of the most exquisite food.',
        image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=800',
        isVeg: false
      });
    }
  }, [id]);

  const recommendedItems = foodData
    .filter(item => item.category === food?.category && item.id !== food?.id)
    .slice(0, 8);

  const handleAddToCart = () => {
    setAdding(true);
    addToCart(food.id, quantity, portion);
    setTimeout(() => {
      setAdding(false);
      navigate('/cart');
    }, 400);
  };

  if (!food) return <div className="text-center p-12">Loading details...</div>;
  const currentPrice = food.price ? (
    portion === 'Couple' ? Math.round(food.price * 1.8) :
    portion === 'Family' ? Math.round(food.price * 2.5) : food.price
  ) : 0;
  
  return (
    <div className="max-w-5xl mx-auto pb-16">
      <div className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-100 flex flex-col md:flex-row mb-12">
        <div className="md:w-1/2 h-64 md:h-auto relative">
          <div className="absolute top-4 left-4 z-10 bg-white p-2 rounded-md shadow-md flex items-center justify-center">
            <div className={`w-5 h-5 border-2 ${food.isVeg ? 'border-green-600' : 'border-red-600'} rounded-sm flex items-center justify-center`}>
              <div className={`w-2.5 h-2.5 rounded-full ${food.isVeg ? 'bg-green-600' : 'bg-red-600'}`}></div>
            </div>
          </div>
          <img src={food.image} alt={food.name} className="w-full h-full object-cover" />
        </div>
        <div className="p-8 md:w-1/2 flex flex-col justify-center">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold text-slate-900">{food.name}</h1>
            <span className="bg-yellow-100 text-yellow-800 text-sm px-3 py-1 rounded-full font-bold">
              ★ {food.rating}
            </span>
          </div>
          <p className="text-lg font-semibold text-slate-500 capitalize mb-2">{food.category}</p>
          <div className="flex items-end gap-3 mb-6">
            <p className="text-4xl font-black text-brand-primary">₹{currentPrice}</p>
            <p className="text-xl font-semibold text-slate-400 line-through decoration-slate-400 decoration-1 mb-1">
              ₹{Math.floor(currentPrice * 1.25)}
            </p>
            <span className="bg-red-100 text-brand-primary text-sm px-2 py-1 rounded font-bold mb-1.5 ml-1 border border-red-200">20% OFF</span>
          </div>
          <p className="text-slate-600 mb-8 leading-relaxed">{food.description}</p>
          
          {/* Portion Size Toggle for Biryanis */}
          {(food.category || '').toLowerCase().includes('biryani') && (
            <div className="mb-6">
              <h3 className="text-sm font-bold text-slate-700 mb-3">Select Portion</h3>
              <div className="flex gap-3">
                {['Single', 'Couple', 'Family'].map(p => (
                  <button
                    key={p}
                    onClick={() => setPortion(p)}
                    className={`flex-1 py-2.5 rounded-xl border-2 font-bold transition-all shadow-sm ${
                      portion === p 
                        ? 'border-brand-primary bg-red-50 text-brand-primary' 
                        : 'border-slate-200 text-slate-500 hover:border-slate-300 bg-white'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          <div className="flex items-center space-x-4 mb-8">
            <div className="flex items-center border border-slate-300 rounded-lg">
              <button 
                className="px-4 py-2 text-xl font-bold hover:bg-slate-100"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >-</button>
              <span className="px-4 font-bold border-l border-r border-slate-300">{quantity}</span>
              <button 
                className="px-4 py-2 text-xl font-bold hover:bg-slate-100"
                onClick={() => setQuantity(quantity + 1)}
              >+</button>
            </div>
            <div className="text-sm font-bold text-slate-700">Total: ₹{currentPrice * quantity}</div>
          </div>

          <button 
            onClick={handleAddToCart}
            disabled={adding}
            className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-red-800 transition-colors shadow-lg shadow-red-900/20 disabled:opacity-70"
          >
            {adding ? 'Adding...' : 'Add to Cart'}
          </button>
        </div>
      </div>

      {/* Highlights Section */}
      <div className="mt-8 mb-4 bg-slate-50 rounded-xl p-6 border border-slate-100 shadow-sm">
        <h3 className="text-xl font-bold text-slate-800 mb-4">Highlights</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-center space-x-4 bg-white p-4 rounded-lg shadow-sm border border-slate-100 hover:border-brand-primary/30 transition-colors">
            <div className="bg-yellow-100 text-yellow-600 p-2 rounded-full text-xl flex-shrink-0">
              🌟
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Premium</p>
              <p className="text-xs text-slate-500">Quality Assured</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 bg-white p-4 rounded-lg shadow-sm border border-slate-100 hover:border-brand-primary/30 transition-colors">
            <div className="bg-orange-100 text-orange-600 p-2 rounded-full text-xl flex-shrink-0">
              😋
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Authentic</p>
              <p className="text-xs text-slate-500">Rich Flavors</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 bg-white p-4 rounded-lg shadow-sm border border-slate-100 hover:border-brand-primary/30 transition-colors">
            <div className="bg-green-100 text-green-600 p-2 rounded-full text-xl flex-shrink-0">
              🥦
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Fresh</p>
              <p className="text-xs text-slate-500">Finest Ingredients</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 bg-white p-4 rounded-lg shadow-sm border border-slate-100 hover:border-brand-primary/30 transition-colors">
            <div className="bg-blue-100 text-blue-600 p-2 rounded-full text-xl flex-shrink-0">
              🍽️
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Generous</p>
              <p className="text-xs text-slate-500">Perfect Size</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Section */}
      {recommendedItems.length > 0 && (
        <div className="mt-16">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-black text-slate-900">Recommended for you</h2>
              <p className="text-slate-500 mt-1">You might also like these delicious items from the same category</p>
            </div>
            <Link to={`/category/${food.category}`} className="text-brand-primary font-bold hover:underline mb-1">
              View all {food.category} →
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedItems.map(item => (
              <FoodCard key={item.id} food={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FoodDetail;
