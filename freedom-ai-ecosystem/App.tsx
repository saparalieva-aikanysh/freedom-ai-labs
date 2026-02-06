
import React, { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import PlatformDetails from './pages/PlatformDetails';
import ChatAssistant from './pages/ChatAssistant';
import SpeechProcessing from './pages/SpeechProcessing';
import RDPortal from './pages/RDPortal';
import ContactDemo from './pages/ContactDemo';

const App: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Helper to determine if we should show standard bottom navigation
  const showNav = !['/chat'].includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen font-sans">
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/platform" element={<PlatformDetails />} />
          <Route path="/chat" element={<ChatAssistant />} />
          <Route path="/speech" element={<SpeechProcessing />} />
          <Route path="/rd" element={<RDPortal />} />
          <Route path="/contact" element={<ContactDemo />} />
        </Routes>
      </div>

      {showNav && (
        <nav className="sticky bottom-0 bg-white/90 dark:bg-[#101922]/90 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 flex justify-around items-center py-3 px-6 z-50">
          <button 
            onClick={() => navigate('/')}
            className={`flex flex-col items-center gap-1 ${location.pathname === '/' ? 'text-primary' : 'text-gray-400'}`}
          >
            <span className="material-symbols-outlined">home</span>
            <span className="text-[10px] font-bold">Home</span>
          </button>
          <button 
            onClick={() => navigate('/speech')}
            className={`flex flex-col items-center gap-1 ${location.pathname === '/speech' ? 'text-primary' : 'text-gray-400'}`}
          >
            <span className="material-symbols-outlined">translate</span>
            <span className="text-[10px] font-bold">Speech</span>
          </button>
          <button 
            onClick={() => navigate('/contact')}
            className={`flex flex-col items-center gap-1 ${location.pathname === '/contact' ? 'text-primary' : 'text-gray-400'}`}
          >
            <span className="material-symbols-outlined">contact_support</span>
            <span className="text-[10px] font-bold">Contact</span>
          </button>
          <button 
            onClick={() => navigate('/rd')}
            className={`flex flex-col items-center gap-1 ${location.pathname === '/rd' ? 'text-primary' : 'text-gray-400'}`}
          >
            <span className="material-symbols-outlined">analytics</span>
            <span className="text-[10px] font-bold">Portal</span>
          </button>
        </nav>
      )}
    </div>
  );
};

export default App;
