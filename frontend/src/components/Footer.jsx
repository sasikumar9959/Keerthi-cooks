import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#1f1f1f] text-slate-300 py-10 text-center mt-auto shadow-inner">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-black text-white mb-4 tracking-tight">Keerthi's <span className="text-brand-primary">Cooks</span></h2>
        <p className="text-sm mb-8 max-w-md mx-auto leading-relaxed text-slate-400">
          A Symphony of Saffron & Spice, Delivering Authentic Biryani to Your Doorstep.
        </p>
        
        {/* Navigation Links */}
        <div className="flex justify-center space-x-8 text-sm font-bold mb-8">
          <Link to="/about" className="hover:text-brand-primary transition-colors">About Us</Link>
          <Link to="/contact" className="hover:text-brand-primary transition-colors">Contact</Link>
          <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mb-8">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-primary text-slate-400 hover:text-white transition-all transform hover:scale-110 shadow-sm border border-slate-700">
            <FaFacebook size={18} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#E1306C] text-slate-400 hover:text-white transition-all transform hover:scale-110 shadow-sm border border-slate-700">
            <FaInstagram size={18} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#1DA1F2] text-slate-400 hover:text-white transition-all transform hover:scale-110 shadow-sm border border-slate-700">
            <FaTwitter size={18} />
          </a>
        </div>
        
        <p className="text-xs text-slate-600 font-medium">
          &copy; {new Date().getFullYear()} Keerthi's Cooks. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
