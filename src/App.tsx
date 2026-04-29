import React, { useState } from 'react';
import Calculator from './components/Calculator';
import GreeksViewer from './components/GreeksViewer';

export default function App() {
  const [activeTab, setActiveTab] = useState<'calc' | '3d'>('calc');

  return (
    <div className="flex flex-col w-full h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">
      {/* Header Navigation */}
      <header className="h-14 border-b border-slate-200 bg-white flex items-center justify-between px-6 shadow-sm z-10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-800">Black-Scholes <span className="text-blue-600">Demo</span></span>
        </div>
        
        <div className="flex items-center gap-6 text-sm font-medium h-full">
          <nav className="flex gap-4 h-full">
            <button
              onClick={() => setActiveTab('calc')}
              className={`h-full flex items-center transition-all px-2 ${
                activeTab === 'calc' 
                  ? 'text-blue-600 border-b-2 border-blue-600 mt-[1px]' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Option Pricing
            </button>
            <button
              onClick={() => setActiveTab('3d')}
              className={`h-full flex items-center transition-all px-2 ${
                activeTab === '3d' 
                  ? 'text-blue-600 border-b-2 border-blue-600 mt-[1px]' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Volatility Surface
            </button>
          </nav>
          <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-slate-200"></div>
            <span className="text-slate-600">Sid Jain</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex flex-1 overflow-hidden">
        {activeTab === 'calc' && <Calculator />}
        {activeTab === '3d' && <GreeksViewer />}
      </main>

      {/* Footer Status */}
      <footer className="h-8 bg-slate-800 text-slate-400 text-[10px] px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span> SYSTEM ACTIVE</span>
          <span>MARKET: CLOSED (POST-MARKET)</span>
          <span>ENGINE: B-S ANALYTICS V4.2</span>
        </div>
        <div>
          &copy; 2026 BLACK-SCHOLES DEMO. DATA REFRESHED: 16:00:00 EST
        </div>
      </footer>
    </div>
  );
}
