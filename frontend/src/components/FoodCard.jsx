import React from 'react';
import { Link } from 'react-router-dom';

const FoodCard = ({ food }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 relative">
      <div className="absolute top-2 left-2 z-10 bg-white p-1 rounded-sm shadow-sm flex items-center justify-center">
        <div className={`w-3 h-3 border-2 ${food.isVeg ? 'border-green-600' : 'border-red-600'} rounded-sm flex items-center justify-center`}>
          <div className={`w-1.5 h-1.5 rounded-full ${food.isVeg ? 'bg-green-600' : 'bg-red-600'}`}></div>
        </div>
      </div>
      <div className="h-48 overflow-hidden bg-slate-200">
        <img 
          src={food.image || 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop'} 
          alt={food.name} 
          className="w-full h-full object-cover relative z-0"
        />
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-slate-900 truncate pr-2">{food.name}</h3>
          <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-bold whitespace-nowrap">
            ★ {food.rating}
          </span>
        </div>
        <p className="text-slate-500 text-sm mb-4 line-clamp-2">{food.description}</p>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-brand-primary">₹{food.price}</span>
            <span className="text-sm font-medium text-slate-400 line-through decoration-slate-400 decoration-1">
              ₹{Math.floor(food.price * 1.25)}
            </span>
          </div>
          <Link 
            to={`/food/${food.id}`} 
            className="px-4 py-2 bg-brand-primary text-white text-sm font-semibold rounded-lg hover:bg-red-800 transition-colors cursor-pointer"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
