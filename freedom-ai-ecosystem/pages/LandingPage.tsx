
import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      <header className="px-6 py-12 text-center bg-gradient-to-b from-primary/5 to-transparent">
        <div className="flex justify-center mb-4">
          <div className="bg-primary size-12 rounded-xl flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-3xl">psychology</span>
          </div>
        </div>
        <div className="inline-flex items-center px-4 py-1 mb-6 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
          The Next Evolution of Intelligence
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight mb-4 font-display">
          Freedom <br /><span className="text-primary">AI Labs</span>
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-lg max-w-md mx-auto leading-relaxed mb-8">
          Empowering humanity through sophisticated language models and automated AI workforce platforms.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => navigate('/platform')}
            className="px-8 py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/30 hover:scale-[1.02] transition-all"
          >
            Explore Our Products →
          </button>
          <button 
            onClick={() => navigate('/rd')}
            className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold rounded-xl border border-slate-200 dark:border-slate-700 transition-all"
          >
            Research Papers
          </button>
        </div>
      </header>

      <section className="px-6 py-12">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-3xl font-bold font-display">Ecosystem</h2>
          <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">01 / Products</span>
        </div>

        <div className="grid gap-6">
          {/* Assistant Card */}
          <div 
            onClick={() => navigate('/chat')}
            className="group p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md cursor-pointer transition-all"
          >
            <div className="size-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-primary flex items-center justify-center mb-6">
              <span className="material-symbols-outlined">smart_toy</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Freedom AI Assistant</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 leading-relaxed">
              The primary bridge between users and Freedom-streams. A personalized interface designed for seamless human-AI interaction.
            </p>
            <span className="text-primary text-xs font-bold uppercase tracking-wider group-hover:underline">Learn More →</span>
          </div>

          {/* Speech Card */}
          <div 
            onClick={() => navigate('/speech')}
            className="group p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md cursor-pointer transition-all"
          >
            <div className="size-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 text-emerald-500 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined">language</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Freedom Speech</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 leading-relaxed">
              Linguistic excellence for Central Asia. Highlighting best-in-class Kazakh language models for local context.
            </p>
            <span className="text-emerald-500 text-xs font-bold uppercase tracking-wider group-hover:underline">Explore Models →</span>
          </div>

          {/* Platform Card */}
          <div 
            onClick={() => navigate('/platform')}
            className="group p-8 bg-navy-900 text-white rounded-3xl shadow-xl hover:scale-[1.01] cursor-pointer transition-all relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <div className="size-12 rounded-xl bg-primary flex items-center justify-center mb-6">
              <span className="material-symbols-outlined">hub</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Freedom AI Platform</h3>
            <p className="text-slate-300 text-sm mb-6 leading-relaxed">
              Revolutionary workforce scaling. Focus on recruiting, onboarding, and training AI agents instead of human staff.
            </p>
            <span className="text-white text-xs font-bold uppercase tracking-wider group-hover:underline">Launch Platform ↗</span>
          </div>
        </div>
      </section>

      <section className="px-6 py-12 text-center bg-slate-50 dark:bg-slate-900/50">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <p className="text-3xl font-extrabold text-primary">99.8%</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">Accuracy</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-primary">240K+</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">Queries/Day</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-primary">40+</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">AI Agents</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-primary">0.1s</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">Latency</p>
          </div>
        </div>
      </section>

      <footer className="px-6 py-12 text-center border-t border-slate-100 dark:border-slate-800">
        <div className="flex justify-center mb-6">
          <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
            <span className="material-symbols-outlined">psychology</span>
          </div>
        </div>
        <h4 className="font-bold text-lg mb-2">Freedom AI Labs</h4>
        <p className="text-slate-500 text-sm mb-8">Building the foundational intelligence layer for the digital economy of tomorrow.</p>
        <div className="flex justify-center gap-4 mb-12">
          <button className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
            <span className="material-symbols-outlined text-sm">public</span>
          </button>
          <button className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
            <span className="material-symbols-outlined text-sm">terminal</span>
          </button>
        </div>
        <div className="grid grid-cols-2 gap-8 text-left max-w-sm mx-auto mb-12">
          <div>
            <h5 className="text-[10px] font-bold uppercase text-slate-400 mb-4 tracking-widest">Resources</h5>
            <ul className="space-y-3 text-sm font-medium">
              <li>AI Models</li>
              <li>Developer API</li>
              <li>Benchmarks</li>
            </ul>
          </div>
          <div>
            <h5 className="text-[10px] font-bold uppercase text-slate-400 mb-4 tracking-widest">Company</h5>
            <ul className="space-y-3 text-sm font-medium">
              <li>About Us</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="size-2 rounded-full bg-emerald-500"></span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Systems Finalized & Verified</span>
        </div>
        <p className="text-[10px] text-slate-400">© 2024 Freedom AI Labs. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
