import React from 'react';

const About = () => {
  return (
    <div className="max-w-6xl mx-auto py-12 px-4 mt-8 mb-12">
      <div className="flex flex-col lg:flex-row bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] overflow-hidden">
        
        {/* Left Side: Chef Logo Space */}
        <div className="lg:w-5/12 bg-[#1a1a1a] p-12 flex flex-col items-center justify-center relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary opacity-20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-secondary opacity-10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
          
          <img 
            src="/lady-logo.png" 
            alt="Keerthi's Signature Chef" 
            className="w-72 h-auto object-contain mb-8 filter drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] relative z-10 transition-transform duration-500 hover:scale-105"
          />
          
          <div className="relative z-10 text-center mt-4">
             <h2 className="text-xl font-black text-white tracking-[0.3em] uppercase mb-1">Authentic</h2>
             <p className="text-brand-primary tracking-[0.4em] text-xs uppercase font-bold">Culinary Art</p>
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="lg:w-7/12 p-10 lg:p-16 flex flex-col justify-center">
          <div className="mb-10">
            <h1 className="text-4xl md:text-5xl font-black text-slate-800 mb-6 leading-tight">
              About Keerthi's <br/> <span className="text-brand-primary">Cooks</span>
            </h1>
            <div className="w-16 h-1.5 bg-brand-primary rounded-full mb-6"></div>
            <p className="text-[#8a1c1c] font-bold text-xl uppercase tracking-wider">A Symphony of Saffron & Spice</p>
          </div>
          
          <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
            <p>
              Welcome to <strong className="text-slate-800">Keerthi's Cooks</strong>, where every meal is a masterclass in flavor. We started with a simple belief: that premium quality ingredients and authentic recipes should be strictly accessible to everyone, right at their doorstep.
            </p>
            <p>
              Our chefs specialize in authentic biryanis, wood-fired pizzas, and diverse global cuisines. We carefully source premium ingredients to ensure that every dish bursts with robust, memorable flavors. From the rich spices in our South Indian curries to the delicate fold of our pasta, we obsess over every granular detail.
            </p>
            <p className="font-semibold text-slate-800 italic border-l-4 border-brand-primary pl-5 py-3 bg-red-50 rounded-r-xl mt-8">
              "Experience the taste of royalty, delivered safely and securely to you."
            </p>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default About;
