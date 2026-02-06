
import React from 'react';
import { useNavigate } from 'react-router-dom';

const PlatformDetails: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-dark text-white min-h-screen">
      <nav className="sticky top-0 z-50 w-full bg-background-dark/80 backdrop-blur-md border-b border-slate-800">
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined">arrow_back_ios</span>
            <span className="text-sm font-medium">Back</span>
          </button>
          <h2 className="text-lg font-bold tracking-tight">Platform Details</h2>
          <span className="material-symbols-outlined text-primary">ios_share</span>
        </div>
      </nav>

      <header className="relative px-6 pt-12 pb-16 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-20 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,_#137fec30,_transparent_70%)]"></div>
        </div>
        <div className="relative z-10 text-center">
          <div className="inline-flex items-center px-3 py-1 mb-6 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
            Freedom AI Labs
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tighter mb-4 font-display">
            Freedom AI <span className="text-primary">Platform</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-md mx-auto leading-relaxed mb-8">
            The digital workforce of the future. Replace manual overhead with autonomous AI agents that work 24/7.
          </p>
          <div className="flex flex-col gap-3 max-w-sm mx-auto">
            <button className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 active:scale-[0.98] transition-transform">
              Request a Demo
            </button>
            <button className="w-full bg-slate-800 text-white font-bold py-4 rounded-xl active:scale-[0.98] transition-transform">
              Consult with Experts
            </button>
          </div>
        </div>
      </header>

      <section className="px-6 py-12 bg-slate-900/50">
        <h2 className="text-2xl font-bold mb-8 flex items-center gap-2 font-display">
          <span className="material-symbols-outlined text-primary">rebase_edit</span>
          Agent Lifecycle
        </h2>
        <div className="space-y-0">
          {/* Step 1: Recruit */}
          <div className="grid grid-cols-[48px_1fr] gap-4">
            <div className="flex flex-col items-center">
              <div className="size-12 rounded-full bg-primary flex items-center justify-center text-white glow-accent">
                <span className="material-symbols-outlined">person_search</span>
              </div>
              <div className="w-0.5 grow bg-slate-700 my-2"></div>
            </div>
            <div className="pb-10 pt-1">
              <h3 className="text-xl font-bold mb-2">1. Recruit</h3>
              <p className="text-slate-400 leading-relaxed mb-4">
                Smart Model Selection: We match specific LLMs and custom models to your business tasks for maximum efficiency.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-slate-800 rounded border border-slate-700 text-xs text-slate-500">GPT-4o</span>
                <span className="px-2 py-1 bg-slate-800 rounded border border-slate-700 text-xs text-slate-500">Claude 3.5</span>
                <span className="px-2 py-1 bg-slate-800 rounded border border-slate-700 text-xs text-slate-500">Llama 3</span>
              </div>
            </div>
          </div>
          {/* Step 2: Onboard */}
          <div className="grid grid-cols-[48px_1fr] gap-4">
            <div className="flex flex-col items-center">
              <div className="size-12 rounded-full bg-primary flex items-center justify-center text-white glow-accent">
                <span className="material-symbols-outlined">hub</span>
              </div>
              <div className="w-0.5 grow bg-slate-700 my-2"></div>
            </div>
            <div className="pb-10 pt-1">
              <h3 className="text-xl font-bold mb-2">2. Onboard</h3>
              <p className="text-slate-400 leading-relaxed mb-4">
                Seamless Integration: API-first agent deployment into your existing tech stack, CRMs, and internal tools.
              </p>
              <div className="rounded-lg bg-black/40 p-3 font-mono text-xs text-primary">
                curl -X POST "https://api.freedomai.com/v1/onboard"
              </div>
            </div>
          </div>
          {/* Step 3: Train */}
          <div className="grid grid-cols-[48px_1fr] gap-4">
            <div className="flex flex-col items-center">
              <div className="size-12 rounded-full bg-primary flex items-center justify-center text-white glow-accent">
                <span className="material-symbols-outlined">psychology</span>
              </div>
            </div>
            <div className="pt-1">
              <h3 className="text-xl font-bold mb-2">3. Train</h3>
              <p className="text-slate-400 leading-relaxed">
                Adaptive Intelligence: Continuous fine-tuning on your proprietary data silos to make agents experts in your specific niche.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <h2 className="text-2xl font-bold mb-8 font-display">Platform Metrics</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 glass-card rounded-2xl p-6 glow-accent">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-slate-500 text-sm font-medium">Average Response Time</p>
                <p className="text-3xl font-bold text-primary">1.2s</p>
              </div>
              <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg">speed</span>
            </div>
            <div className="h-24 w-full bg-primary/5 rounded-lg flex items-end justify-between px-2 pb-2 gap-1 overflow-hidden">
              <div className="w-full bg-primary/20 h-[40%] rounded-t-sm"></div>
              <div className="w-full bg-primary/30 h-[60%] rounded-t-sm"></div>
              <div className="w-full bg-primary/40 h-[45%] rounded-t-sm"></div>
              <div className="w-full bg-primary/50 h-[80%] rounded-t-sm"></div>
              <div className="w-full bg-primary/40 h-[65%] rounded-t-sm"></div>
              <div className="w-full bg-primary/60 h-[90%] rounded-t-sm"></div>
              <div className="w-full bg-primary h-full rounded-t-sm"></div>
            </div>
          </div>
          <div className="glass-card rounded-2xl p-5">
            <span className="material-symbols-outlined text-emerald-500 mb-3">savings</span>
            <p className="text-2xl font-bold">90%</p>
            <p className="text-xs text-slate-500 uppercase font-bold tracking-tighter">Cost Reduction</p>
          </div>
          <div className="glass-card rounded-2xl p-5">
            <span className="material-symbols-outlined text-amber-500 mb-3">trending_up</span>
            <p className="text-2xl font-bold">∞ AI</p>
            <p className="text-xs text-slate-500 uppercase font-bold tracking-tighter">Agent Scalability</p>
          </div>
          <div className="col-span-2 flex items-center gap-4 bg-primary/10 border border-primary/20 rounded-2xl p-4">
            <span className="material-symbols-outlined text-primary text-3xl">verified_user</span>
            <div>
              <h4 className="font-bold">Enterprise Grade Security</h4>
              <p className="text-xs text-slate-400">SOC2 Type II, GDPR, and HIPAA compliant data handling.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 mb-24">
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-800 border border-slate-700 flex items-center justify-center">
          <img 
            className="absolute inset-0 w-full h-full object-cover opacity-40" 
            src="https://picsum.photos/seed/dashboard/800/450"
            alt="Dashboard Visualization" 
          />
          <div className="relative z-10 text-center px-4">
            <span className="material-symbols-outlined text-5xl mb-2 text-primary">play_circle</span>
            <p className="font-bold">Platform Overview Video</p>
            <p className="text-xs text-slate-500">See Freedom AI in action</p>
          </div>
        </div>
      </section>

      <footer className="fixed bottom-0 left-0 w-full bg-background-dark/95 backdrop-blur-xl border-t border-slate-800 px-6 pt-4 pb-8 z-50">
        <div className="flex items-center gap-4">
          <div className="hidden sm:block">
            <p className="text-xs text-slate-500 font-medium">Ready to start?</p>
            <p className="text-sm font-bold">Freedom AI v4.2</p>
          </div>
          <button 
            onClick={() => navigate('/contact')}
            className="flex-1 bg-primary text-white font-bold h-14 rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
          >
            Book a Strategy Call
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default PlatformDetails;
