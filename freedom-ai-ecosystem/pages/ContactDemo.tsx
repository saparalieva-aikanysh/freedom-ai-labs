
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ContactDemo: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    product: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Request submitted! Our team will contact you soon.');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111418] dark:text-white font-display min-h-screen pb-10">
      <header className="sticky top-0 z-50 flex items-center bg-white/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-3 justify-between border-b border-gray-100 dark:border-gray-800">
        <button onClick={() => navigate(-1)} className="text-[#111418] dark:text-white flex size-10 items-center justify-start">
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </button>
        <h2 className="text-lg font-bold tracking-tight flex-1 text-center">Freedom AI Labs</h2>
        <div className="size-10"></div>
      </header>

      <main>
        <section className="px-5 pt-8 pb-6">
          <span className="text-primary font-bold text-sm uppercase tracking-widest">Get In Touch</span>
          <h1 className="text-3xl font-extrabold leading-tight mt-2">Contact Us</h1>
          <p className="text-gray-500 dark:text-gray-400 text-base mt-2 leading-relaxed">
            We're here to help you scale your business with sovereign artificial intelligence.
          </p>
          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-4 bg-white dark:bg-[#1a2632] p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0 size-12">
                <span className="material-symbols-outlined">location_on</span>
              </div>
              <div>
                <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Office Address</p>
                <p className="text-[#111418] dark:text-white text-base font-medium">123 Tech Plaza, San Francisco, CA</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-white dark:bg-[#1a2632] p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0 size-12">
                <span className="material-symbols-outlined">mail</span>
              </div>
              <div>
                <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Support Email</p>
                <p className="text-[#111418] dark:text-white text-base font-medium">hello@freedomai.labs</p>
              </div>
            </div>
          </div>
          <div className="flex gap-4 mt-6">
            <button className="size-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-slate-500"><span className="material-symbols-outlined text-[20px]">share</span></button>
            <button className="size-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-slate-500"><span className="material-symbols-outlined text-[20px]">public</span></button>
            <button className="size-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-slate-500"><span className="material-symbols-outlined text-[20px]">terminal</span></button>
          </div>
        </section>

        <section className="px-5 pt-8 mt-4 bg-white dark:bg-[#161f28] rounded-t-3xl shadow-[0_-8px_30px_rgb(0,0,0,0.04)] border-t border-gray-100 dark:border-gray-800">
          <div className="w-12 h-1 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-6"></div>
          <h2 className="text-2xl font-bold leading-tight">Request a Demo</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 mb-8">Experience the power of local-first LLMs customized for your team.</p>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-semibold px-1">Full Name</label>
              <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full h-14 bg-background-light dark:bg-background-dark border-none rounded-xl px-4 focus:ring-2 focus:ring-primary text-base placeholder:text-gray-400" placeholder="John Doe" type="text"/>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold px-1">Corporate Email</label>
              <input required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full h-14 bg-background-light dark:bg-background-dark border-none rounded-xl px-4 focus:ring-2 focus:ring-primary text-base placeholder:text-gray-400" placeholder="john@company.com" type="email"/>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold px-1">Company Name</label>
              <input required value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} className="w-full h-14 bg-background-light dark:bg-background-dark border-none rounded-xl px-4 focus:ring-2 focus:ring-primary text-base placeholder:text-gray-400" placeholder="Acme Inc." type="text"/>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold px-1">Interested Product</label>
              <select required value={formData.product} onChange={e => setFormData({...formData, product: e.target.value})} className="w-full h-14 bg-background-light dark:bg-background-dark border-none rounded-xl px-4 appearance-none focus:ring-2 focus:ring-primary text-base">
                <option value="">Select a product</option>
                <option value="assistant">Freedom AI Assistant</option>
                <option value="speech">Freedom AI Speech</option>
                <option value="platform">Freedom AI Platform</option>
              </select>
            </div>
            <div className="pt-6">
              <button className="w-full h-16 bg-primary text-white font-bold text-lg rounded-xl shadow-lg shadow-primary/30 active:scale-[0.98] transition-all" type="submit">
                Submit Request
              </button>
            </div>
            <p className="text-center text-xs text-gray-400 mt-4 leading-relaxed">
              By submitting this request, you agree to our <span className="underline text-primary cursor-pointer">Privacy Policy</span> and <span className="underline text-primary cursor-pointer">Terms of Service</span>.
            </p>
          </form>
        </section>
      </main>
    </div>
  );
};

export default ContactDemo;
