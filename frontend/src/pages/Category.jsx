import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import FoodCard from '../components/FoodCard';
import { foodData } from '../data/foodData';

const Category = () => {
  const { categoryName } = useParams();
  const [searchParams] = useSearchParams();
  const [foods, setFoods] = useState([]);
  
  // Filters
  const [vegOnly, setVegOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [minRating, setMinRating] = useState(0);

  useEffect(() => {
    let results = [];
    if (categoryName === 'search') {
      const q = searchParams.get('q')?.toLowerCase() || '';
      results = foodData.filter(item => 
        item.name.toLowerCase().includes(q) || 
        item.category.toLowerCase().includes(q)
      );
    } else {
      results = foodData.filter(
        item => item.category.toLowerCase() === categoryName.toLowerCase()
      );
    }

    // Apply Filters
    if (vegOnly) results = results.filter(item => item.isVeg);
    results = results.filter(item => item.price <= maxPrice);
    results = results.filter(item => item.rating >= minRating);

    setFoods(results);

  }, [categoryName, searchParams, vegOnly, maxPrice, minRating]);

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Sidebar Filters */}
      <div className="md:w-1/4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 sticky top-24">
          <h2 className="text-xl font-bold mb-4 border-b pb-2">Filters</h2>
          
          <div className="mb-6">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input 
                type="checkbox" 
                checked={vegOnly} 
                onChange={() => setVegOnly(!vegOnly)}
                className="w-5 h-5 text-green-600 rounded focus:ring-green-500"
              />
              <span className="font-medium text-slate-700">Vegetarian Only 🟩</span>
            </label>
          </div>

          <div className="mb-6">
            <label className="block font-medium text-slate-700 mb-2">
              Max Price: <span className="font-bold text-brand-primary">₹{maxPrice}</span>
            </label>
            <input 
              type="range" min="50" max="1500" step="50" 
              value={maxPrice} 
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-brand-primary"
            />
          </div>

          <div className="mb-6">
            <label className="block font-medium text-slate-700 mb-2">
              Minimum Rating: <span className="font-bold text-yellow-500">★ {minRating}+</span>
            </label>
            <input 
              type="range" min="0" max="5" step="0.5" 
              value={minRating} 
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="w-full accent-yellow-500"
            />
          </div>
          
          <button 
            onClick={() => { setVegOnly(false); setMaxPrice(1000); setMinRating(0); }}
            className="w-full py-2 text-sm text-slate-500 hover:text-slate-800 border rounded-lg"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="md:w-3/4">
        <div className="bg-brand-primary text-white p-8 rounded-xl mb-6 flex items-center justify-between shadow-md">
          <div>
            <h1 className="text-3xl font-bold capitalize">
              {categoryName === 'search' ? `Search Results: "${searchParams.get('q')}"` : `${categoryName} Collection`}
            </h1>
            <p className="opacity-80 mt-2">Showing {foods.length} items purely crafted for you.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {foods.map(food => (
            <FoodCard key={food.id} food={food} />
          ))}
          {foods.length === 0 && (
            <div className="col-span-full text-center py-20 bg-slate-50 rounded-xl">
              <p className="text-slate-500 text-lg">No items match your filter criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Category;
