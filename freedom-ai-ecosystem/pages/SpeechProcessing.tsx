
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

const SpeechProcessing: React.FC = () => {
  const [text, setText] = useState('');
  const [result, setResult] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState<'text' | 'audio'>('text');

  const handleProcess = async () => {
    if (!text.trim() || isProcessing) return;
    setIsProcessing(true);
    setResult('');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Please analyze the following Kazakh text and provide a summary of its linguistic nuances, dialect possibilities, and a professional translation into English. Text: "${text}"`,
        config: {
            systemInstruction: "You are a specialist in Kazakh linguistics. You provide high-fidelity analysis and natural translations."
        }
      });
      setResult(response.text || "Analysis failed.");
    } catch (error) {
      console.error(error);
      setResult("Error processing text. Please check your connection.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen pb-24">
      <nav className="sticky top-0 z-50 flex items-center justify-between bg-white/80 dark:bg-background-dark/80 backdrop-blur-md p-4 border-b border-[#dbe0e6] dark:border-gray-800">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl">language</span>
          <h2 className="text-[#111418] dark:text-white text-lg font-bold tracking-tight">Freedom Speech</h2>
        </div>
        <span className="material-symbols-outlined text-[#111418] dark:text-white">help_outline</span>
      </nav>

      <main className="max-w-[480px] mx-auto px-4">
        <header className="relative overflow-hidden py-10 text-center">
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#137fec 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }}></div>
          <div className="relative z-10 flex flex-col items-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-primary text-xs font-bold uppercase tracking-wider">
              <span className="material-symbols-outlined text-sm">auto_awesome</span>
              Kazakh AI Powerhouse
            </div>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#111418] dark:text-white sm:text-4xl">
              Freedom Speech: The Future of Kazakh Language AI
            </h1>
            <p className="mt-4 text-sm text-[#617589] dark:text-gray-400 max-w-[320px]">
              State-of-the-art models designed specifically for the nuances of the Kazakh language.
            </p>
          </div>
        </header>

        <section className="space-y-4">
          <div className="flex border-b border-[#dbe0e6] dark:border-gray-800 mb-2">
            <button 
              onClick={() => setActiveTab('text')}
              className={`flex-1 flex flex-col items-center justify-center border-b-[2px] pb-3 pt-4 font-bold text-sm transition-all ${activeTab === 'text' ? 'border-primary text-primary' : 'border-transparent text-[#617589]'}`}
            >
              Text Input
            </button>
            <button 
              onClick={() => setActiveTab('audio')}
              className={`flex-1 flex flex-col items-center justify-center border-b-[2px] pb-3 pt-4 font-bold text-sm transition-all ${activeTab === 'audio' ? 'border-primary text-primary' : 'border-transparent text-[#617589]'}`}
            >
              Audio Upload
            </button>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-xl border border-[#dbe0e6] dark:border-gray-800 p-4 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <label className="text-sm font-semibold text-[#111418] dark:text-white">Input (Kazakh)</label>
              <span className="text-xs text-[#617589] dark:text-gray-500">Auto-detecting dialect...</span>
            </div>
            <textarea 
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full min-h-[140px] resize-none rounded-lg border-none bg-background-light dark:bg-gray-800 p-3 text-base text-[#111418] dark:text-white placeholder:text-[#617589] focus:ring-2 focus:ring-primary focus:outline-none transition-all" 
              placeholder="Сөйлемді осында енгізіңіз немесе мәтінді теріңіз..."
            ></textarea>
            <div className="mt-4 flex gap-3">
              <button 
                onClick={handleProcess}
                disabled={isProcessing || !text.trim()}
                className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-white font-bold text-sm shadow-md hover:bg-primary/90 transition-all active:scale-[0.98] disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-xl">translate</span>
                <span>{isProcessing ? 'Processing...' : 'Process with AI'}</span>
              </button>
              <button className="flex aspect-square w-12 items-center justify-center rounded-xl bg-background-light dark:bg-gray-800 text-[#111418] dark:text-white border border-[#dbe0e6] dark:border-gray-700">
                <span className="material-symbols-outlined">mic</span>
              </button>
            </div>
          </div>

          <div className="relative py-6 flex justify-center items-center">
            <div className="h-[1px] w-full bg-[#dbe0e6] dark:bg-gray-800 absolute"></div>
            <div className="relative z-10 bg-background-light dark:bg-background-dark px-4">
              <span className="material-symbols-outlined text-primary text-2xl">insights</span>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-xl border border-[#dbe0e6] dark:border-gray-800 p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-[#111418] dark:text-white mb-3">AI Results</h3>
            <div className="rounded-lg bg-gray-50 dark:bg-gray-800/50 p-4 border-l-4 border-primary">
              <p className="text-sm leading-relaxed text-[#111418] dark:text-gray-200 italic">
                {result || "Транскрипция нәтижесі осында көрсетіледі..."}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[#dbe0e6] dark:border-gray-800 pt-3">
              <div className="flex gap-4">
                <button className="text-primary text-xs font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">content_copy</span> Copy
                </button>
                <button className="text-[#617589] dark:text-gray-400 text-xs font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">share</span> Share
                </button>
              </div>
              <div className="flex items-center gap-1">
                <span className={`h-2 w-2 rounded-full ${isProcessing ? 'bg-amber-500 animate-pulse' : 'bg-green-500'}`}></span>
                <span className="text-[10px] font-medium text-[#617589] uppercase tracking-tighter">{isProcessing ? 'Processing' : 'Ready'}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12 space-y-6">
          <h3 className="text-center text-lg font-extrabold text-[#111418] dark:text-white px-8">
            Designed for the Heart of Central Asia
          </h3>
          <div className="grid gap-4">
             <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-900 rounded-xl border border-[#dbe0e6] dark:border-gray-800 shadow-sm">
              <div className="h-12 w-12 shrink-0 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
                <span className="material-symbols-outlined">forum</span>
              </div>
              <div>
                <h4 className="font-bold text-[#111418] dark:text-white">Dialect Support</h4>
                <p className="text-xs text-[#617589] dark:text-gray-400">Understands regional nuances across Kazakhstan.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-900 rounded-xl border border-[#dbe0e6] dark:border-gray-800 shadow-sm">
              <div className="h-12 w-12 shrink-0 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
                <span className="material-symbols-outlined">verified_user</span>
              </div>
              <div>
                <h4 className="font-bold text-[#111418] dark:text-white">98% Accuracy</h4>
                <p className="text-xs text-[#617589] dark:text-gray-400">Optimized for high-fidelity speech-to-text.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 dark:bg-background-dark/90 backdrop-blur-lg border-t border-[#dbe0e6] dark:border-gray-800 flex justify-center z-50">
        <button className="w-full max-w-[448px] h-12 flex items-center justify-center rounded-xl bg-primary text-white font-bold text-sm shadow-lg hover:shadow-xl transition-shadow">
          Explore API Documentation
        </button>
      </div>
    </div>
  );
};

export default SpeechProcessing;
