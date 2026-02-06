
import React from 'react';

const RDPortal: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen pb-24">
      <nav className="sticky top-0 z-50 flex items-center bg-white/90 dark:bg-background-dark/90 backdrop-blur-md p-4 justify-between border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="bg-primary size-9 rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined">rocket_launch</span>
          </div>
          <div>
            <h1 className="text-[#111418] dark:text-white text-lg font-bold leading-none tracking-tight">Freedom AI Labs</h1>
            <p className="text-[10px] uppercase tracking-widest text-primary font-bold">R&D Portal</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="size-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <div className="size-10 rounded-full bg-cover bg-center border-2 border-primary/20" style={{ backgroundImage: 'url("https://picsum.photos/seed/user/100/100")' }}></div>
        </div>
      </nav>

      <main>
        <div className="p-4">
          <div className="flex min-h-[320px] flex-col gap-6 bg-cover bg-center items-start justify-end px-6 pb-10 rounded-xl relative overflow-hidden shadow-xl" 
               style={{ backgroundImage: 'linear-gradient(rgba(19, 127, 236, 0.85), rgba(16, 25, 34, 0.95)), url("https://picsum.photos/seed/neural/800/600")' }}>
            <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20">
              <span className="text-white text-xs font-medium">Internal Release v2.4</span>
            </div>
            <div className="z-10">
              <h1 className="text-white text-3xl font-extrabold leading-tight tracking-[-0.033em]">
                AI Research & Enablement
              </h1>
              <p className="text-white/80 text-sm font-normal leading-relaxed max-w-[320px] mt-2">
                Empowering Freedom AI Labs with cutting-edge knowledge transfer and internal research insights.
              </p>
            </div>
            <div className="flex gap-3 z-10">
              <button className="rounded-lg h-10 px-5 bg-white text-primary text-sm font-bold shadow-lg">View Portfolio</button>
              <button className="rounded-lg h-10 px-4 bg-white/20 text-white text-sm font-bold backdrop-blur-sm border border-white/30">Library</button>
            </div>
          </div>
        </div>

        <div className="px-4 py-6">
          <h2 className="text-[#111418] dark:text-white text-xl font-bold mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">search</span> Knowledge Base
          </h2>
          <div className="flex w-full items-stretch rounded-xl h-14 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm transition-all">
            <div className="text-[#617589] flex items-center justify-center pl-4">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input className="flex w-full border-none bg-transparent focus:ring-0 placeholder:text-[#617589] px-4 text-base" placeholder="Search internal AI insights and papers..."/>
            <div className="flex items-center pr-3">
              <button className="bg-primary/10 text-primary p-2 rounded-lg"><span className="material-symbols-outlined text-sm">tune</span></button>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between px-4 mb-4">
            <h2 className="text-[#111418] dark:text-white text-xl font-bold">Training Modules</h2>
            <button className="text-primary text-sm font-bold">View All</button>
          </div>
          <div className="flex overflow-x-auto gap-4 px-4 pb-4 no-scrollbar">
            <div className="min-w-[280px] bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="h-32 w-full bg-cover bg-center" style={{ backgroundImage: 'url("https://picsum.photos/seed/tech1/400/200")' }}></div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-[#111418] dark:text-white text-base">AI Fundamentals</h3>
                  <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Ongoing</span>
                </div>
                <p className="text-xs text-gray-500 mb-4 flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">schedule</span> 4h 30m total
                </p>
                <div className="w-full bg-gray-100 dark:bg-gray-700 h-1.5 rounded-full mb-2">
                  <div className="bg-primary h-1.5 rounded-full" style={{ width: '80%' }}></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Progress: 80%</span>
                  <button className="text-primary text-sm font-bold">Resume</button>
                </div>
              </div>
            </div>
            <div className="min-w-[280px] bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="h-32 w-full bg-cover bg-center" style={{ backgroundImage: 'url("https://picsum.photos/seed/tech2/400/200")' }}></div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-[#111418] dark:text-white text-base">LLM Fine-tuning</h3>
                  <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase">New</span>
                </div>
                <p className="text-xs text-gray-500 mb-4 flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">schedule</span> 6h 15m total
                </p>
                <div className="w-full bg-gray-100 dark:bg-gray-700 h-1.5 rounded-full mb-2">
                  <div className="bg-primary h-1.5 rounded-full" style={{ width: '20%' }}></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Progress: 20%</span>
                  <button className="text-primary text-sm font-bold">Start</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 mb-8">
          <h2 className="text-[#111418] dark:text-white text-xl font-bold mb-4">Latest Research Papers</h2>
          <div className="space-y-3">
            {[
              { title: 'Optimizing Transformer Latency', date: 'May 2024', author: 'Dr. Elena Vance', tags: ['Inference', 'Scalability'] },
              { title: 'Ethical Guardrails in RAG', date: 'Apr 2024', author: 'Ethics Committee', tags: ['Compliance', 'RAG'] },
            ].map((paper, i) => (
              <div key={i} className="flex gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 items-center">
                <div className="size-14 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-3xl">description</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-[#111418] dark:text-white truncate">{paper.title}</h4>
                  <p className="text-[11px] text-gray-500 font-medium">{paper.date} • {paper.author}</p>
                  <div className="flex gap-2 mt-2">
                    {paper.tags.map(tag => (
                      <span key={tag} className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-[9px] font-bold rounded uppercase">{tag}</span>
                    ))}
                  </div>
                </div>
                <button className="size-10 bg-background-light dark:bg-gray-700 rounded-lg flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">download</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default RDPortal;
