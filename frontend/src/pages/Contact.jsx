import React from 'react';
import { FiMapPin, FiPhone, FiMail, FiSend } from 'react-icons/fi';

const Contact = () => {
  return (
    <div className="max-w-6xl mx-auto py-12 px-4 mt-8 mb-16">
      
      {/* Header section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black text-slate-800 mb-4 tracking-tight">Let's <span className="text-brand-primary">Talk</span></h1>
        <div className="w-20 h-1.5 bg-brand-primary rounded-full mx-auto mb-6"></div>
        <p className="text-slate-500 font-medium text-xl max-w-2xl mx-auto leading-relaxed">We'd love to hear from you. Whether you have a question about our menu, pricing, or anything else, our team is ready to assist you.</p>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-0 bg-white rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.06)] overflow-hidden">
        
        {/* Left Side: Contact Form */}
        <div className="lg:w-3/5 p-10 lg:p-14">
          <h2 className="text-2xl font-bold text-slate-800 mb-8">Send us a Message</h2>
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">First Name</label>
                <input type="text" className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary outline-none transition-all placeholder-slate-400 font-medium" placeholder="John" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Last Name</label>
                <input type="text" className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary outline-none transition-all placeholder-slate-400 font-medium" placeholder="Doe" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
              <input type="email" className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary outline-none transition-all placeholder-slate-400 font-medium" placeholder="john@example.com" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
              <textarea rows="4" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary outline-none transition-all placeholder-slate-400 font-medium resize-none" placeholder="How can we help you?"></textarea>
            </div>
            <button type="submit" className="inline-flex items-center gap-2 bg-brand-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-brand-secondary transition-all transform hover:-translate-y-1 shadow-lg shadow-red-900/30">
              Send Message <FiSend />
            </button>
          </form>
        </div>

        {/* Right Side: Contact Info */}
        <div className="lg:w-2/5 bg-[#1a1a1a] p-10 lg:p-14 text-white relative overflow-hidden flex flex-col justify-center">
           <div className="absolute top-0 right-0 w-80 h-80 bg-brand-primary opacity-20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
           <div className="absolute bottom-0 left-0 w-80 h-80 bg-yellow-600 opacity-10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
           
           <h3 className="text-2xl font-bold mb-12 relative z-10 text-white tracking-wide">Contact Information</h3>
           
           <div className="space-y-12 relative z-10">
             <div className="flex items-start gap-6 group">
                <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-primary group-hover:border-brand-primary transition-all duration-300">
                  <FiPhone className="text-2xl text-brand-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <div className="pt-1">
                  <p className="text-xs text-slate-400 uppercase tracking-[0.2em] font-bold mb-1">Call Us</p>
                  <p className="text-lg font-medium tracking-wide">+91 9959877084</p>
                </div>
             </div>
             
             <div className="flex items-start gap-6 group">
                <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-primary group-hover:border-brand-primary transition-all duration-300">
                  <FiMail className="text-2xl text-brand-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <div className="pt-1">
                  <p className="text-xs text-slate-400 uppercase tracking-[0.2em] font-bold mb-1">Email Us</p>
                  <p className="text-lg font-medium text-brand-primary">support@keerthicooks.com</p>
                </div>
             </div>

             <div className="flex items-start gap-6 group">
                <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-primary group-hover:border-brand-primary transition-all duration-300">
                  <FiMapPin className="text-2xl text-brand-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <div className="pt-1">
                  <p className="text-xs text-slate-400 uppercase tracking-[0.2em] font-bold mb-1">Visit Us</p>
                  <p className="text-lg font-medium leading-relaxed">Vijayawada, Andhra Pradesh<br/>India, 520001</p>
                </div>
             </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;
