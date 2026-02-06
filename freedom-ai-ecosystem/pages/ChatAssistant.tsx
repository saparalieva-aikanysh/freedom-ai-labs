
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
}

const ChatAssistant: React.FC = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: "Hello! I'm your Freedom AI Assistant. How can I help you today? I can help with analysis, drafting content, or navigating the Freedom ecosystem.",
      time: '9:41 AM'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<Chat | null>(null);

  useEffect(() => {
    // Initialize Gemini Chat
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    chatRef.current = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: 'You are Freedom AI Assistant, an expert in the Freedom AI ecosystem. You help users understand AI agents, speech processing, and R&D papers. Keep your tone professional, helpful, and concise.',
      },
    });
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !chatRef.current || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputValue,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
      const result = await chatRef.current.sendMessage({ message: userMessage.text });
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: result.text || "I'm sorry, I couldn't process that.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      console.error("Gemini Error:", error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: "I encountered an error. Please try again later.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-screen max-h-screen bg-slate-50 overflow-hidden font-sans">
      <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-slate-200 px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="text-slate-500">
             <span className="material-symbols-outlined">arrow_back_ios</span>
          </button>
          <div className="w-10 h-10 bg-navy-950 rounded-xl flex items-center justify-center">
            <span className="material-symbols-outlined text-white">psychology</span>
          </div>
          <div>
            <h1 className="font-display font-bold text-navy-900 text-base leading-none">Freedom AI</h1>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Online</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-slate-500">search</span>
          <span className="material-symbols-outlined text-slate-500">more_vert</span>
        </div>
      </header>

      <main ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6 space-y-6 bg-slate-50/50 custom-scrollbar">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'gap-3'} max-w-[90%] ${msg.sender === 'user' ? 'ml-auto' : ''}`}>
            {msg.sender === 'ai' && (
              <div className="w-8 h-8 rounded-lg bg-navy-900 flex-shrink-0 flex items-center justify-center mt-1">
                <span className="material-symbols-outlined text-white text-xs">auto_awesome</span>
              </div>
            )}
            <div className={`p-4 ${msg.sender === 'user' ? 'bg-primary text-white rounded-2xl rounded-tr-none' : 'bg-white border border-slate-100 rounded-2xl rounded-tl-none shadow-sm'}`}>
              <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              <span className={`text-[10px] ${msg.sender === 'user' ? 'text-blue-100' : 'text-slate-400'} font-medium mt-2 block uppercase tracking-wide`}>
                {msg.time}
              </span>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-3 max-w-[85%] animate-pulse">
            <div className="w-8 h-8 rounded-lg bg-navy-900 flex-shrink-0 flex items-center justify-center mt-1">
              <span className="material-symbols-outlined text-white text-xs">auto_awesome</span>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-none p-4 shadow-sm">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 pt-4 pb-8 px-4">
        <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4">
          <button onClick={() => setInputValue("Explain recruiting features")} className="whitespace-nowrap px-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[16px] text-primary">rocket_launch</span> Get Started
          </button>
          <button onClick={() => setInputValue("View latest research papers")} className="whitespace-nowrap px-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[16px] text-primary">menu_book</span> View Research
          </button>
        </div>
        <div className="flex items-end gap-2">
          <div className="flex-1 bg-slate-100 rounded-[24px] px-3 py-1.5 flex items-end gap-2 border border-slate-200 focus-within:bg-white focus-within:border-primary/30 transition-all">
            <button className="p-1.5 text-slate-500 hover:text-primary">
              <span className="material-symbols-outlined text-[22px]">attach_file</span>
            </button>
            <textarea 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
              className="flex-1 bg-transparent border-none focus:ring-0 text-[15px] text-slate-800 py-2 resize-none max-h-32 placeholder:text-slate-400" 
              placeholder="Message Freedom AI..." 
              rows={1}
            ></textarea>
            <button className="p-1.5 text-slate-500 hover:text-primary">
              <span className="material-symbols-outlined text-[22px]">mic</span>
            </button>
          </div>
          <button 
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            className="w-11 h-11 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30 active:scale-95 transition-all disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[20px]">send</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ChatAssistant;
