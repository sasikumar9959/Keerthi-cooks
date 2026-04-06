import React, { useState, useEffect } from 'react';
import FoodCard from '../components/FoodCard';
import { Link } from 'react-router-dom';
import { foodData } from '../data/foodData';

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      // Pick 8 featured items (1-2 from each category for variety)
      setMenuItems([
        foodData[0], // Biryani 1
        foodData[1], // Biryani 2
        foodData[20], // Pizza 1
        foodData[21], // Pizza 2
        foodData[40], // South Indian 1
        foodData[60], // Chinese 1
        foodData[80], // Desserts 1
        foodData[81], // Desserts 2
      ].filter(Boolean)); // filter out undefined if array is shorter
      setLoading(false);
    }, 400);
  }, []);

  const categories = [
    { name: 'Biryani', image: 'https://img.freepik.com/premium-photo/hyderabadi-chicken-biryani-food-photos_410516-42775.jpg', path: '/category/Biryani' },
    { name: 'Pizza', image: 'https://thumbs.dreamstime.com/b/vibrant-close-up-dripping-slice-pepperoni-pizza-melting-cheese-detailed-angled-shot-fresh-herbs-captured-mid-pull-331817729.jpg', path: '/category/Pizza' },
    { name: 'South Indian', image: 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2024/5/31/5ddbe2bd-5338-4ec6-acd6-a08028b93b5a_27693.jpg', path: '/category/South Indian' },
    { name: 'Pasta', image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=300&auto=format&fit=crop', path: '/category/Pasta' },
    { name: 'Desserts', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=300&auto=format&fit=crop', path: '/category/Desserts' },
  ];

  const scrollToMenu = () => {
    document.getElementById('explore-menu').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pb-16">
      {/* Full Screen Hero Section */}
      <section
        className="relative w-[100vw] -mt-8 mb-16 h-[85vh] overflow-hidden"
        style={{ marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-10"></div>
        <video
          src="/istockphoto-606042756-640_adpp_is.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-start justify-center z-20 text-white px-8 md:px-24 max-w-7xl mx-auto w-full">
          <span className="text-yellow-400 font-bold tracking-widest uppercase mb-4 text-sm md:text-base ml-1">Premium Quality Dining</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight leading-tight">
            Keerthi’s Cooks  <br /><span className="text-brand-secondary">Where Flavor Meets Tradition</span>
          </h1>
          <p className="text-base md:text-xl font-light mb-10 max-w-2xl text-slate-200">
            Discover the authentic taste of royal biryanis, wood-fired pizzas, and global cuisine prepared with strictly premium ingredients.
          </p>
          <button
            onClick={scrollToMenu}
            className="px-10 py-4 bg-brand-primary text-white text-xl font-bold rounded-full hover:bg-brand-primary/80 hover:-translate-y-1 transition-all shadow-[0_0_20px_rgba(138,28,28,0.5)] hover:shadow-[0_0_30px_rgba(138,28,28,0.8)]"
          >
            Explore Menu
          </button>
        </div>
      </section>

      {/* Categories */}
      <section id="explore-menu" className="mb-20 scroll-mt-24">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Browse Categories</h2>
          <div className="w-24 h-1 bg-brand-primary mx-auto rounded-full"></div>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">Explore our carefully curated sections of culinary delights.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((c) => (
            <Link key={c.name} to={c.path} className="group flex flex-col items-center justify-center bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all border border-slate-100 overflow-hidden">
              <div className="w-full h-40 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10"></div>
                <img src={c.image} alt={c.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="w-full py-4 text-center bg-white">
                <span className="font-bold text-slate-800 text-lg group-hover:text-brand-primary transition-colors">{c.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Items */}
      <section
        className="mb-20 bg-slate-50 py-16 border-y border-slate-200 w-[100vw]"
        style={{ marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)', paddingLeft: 'calc(50vw - 50%)', paddingRight: 'calc(50vw - 50%)' }}
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Chef's Recommendations</h2>
          <div className="w-24 h-1 bg-brand-secondary mx-auto rounded-full"></div>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">Our most celebrated dishes globally recognized for their impeccable taste.</p>
        </div>

        {loading ? (
          <div className="text-center py-12 text-slate-500 font-medium animate-pulse text-xl">Preparing the finest menu...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {menuItems.map(food => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        )}
      </section>

      {/* Perks Section */}
      <section className="py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="w-16 h-16 bg-red-50 text-brand-primary rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
              🚀
            </div>
            <h3 className="text-xl font-bold mb-2">Lightning Delivery</h3>
            <p className="text-slate-500 text-sm">Hot and fresh food delivered to your doorstep in under 30 minutes.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
              🌿
            </div>
            <h3 className="text-xl font-bold mb-2">Premium Ingredients</h3>
            <p className="text-slate-500 text-sm">We strictly source organic and premium quality produce globally.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="w-16 h-16 bg-yellow-50 text-yellow-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
              ⭐
            </div>
            <h3 className="text-xl font-bold mb-2">Award-Winning Taste</h3>
            <p className="text-slate-500 text-sm">Ranked globally for our signature Biryani and cultural blend flavors.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
