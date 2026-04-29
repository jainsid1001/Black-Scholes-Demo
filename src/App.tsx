import React, { useState } from 'react';
import Calculator from './components/Calculator';
import GreeksViewer from './components/GreeksViewer';
import { Smartphone, Laptop } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'calc' | '3d'>('calc');
  const [viewMode, setViewMode] = useState<'laptop' | 'mobile'>('laptop');

  if (viewMode === 'mobile') {
    return (
      <div className="flex flex-col w-full h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">
        {/* Mobile Header */}
        <header className="h-14 border-b border-slate-200 bg-white shadow-sm z-10 shrink-0">
          <div className="flex items-center justify-between px-4 h-full gap-2">
            <div className="flex items-center gap-2 shrink-0">
              <div className="w-7 h-7 bg-blue-600 rounded flex items-center justify-center text-white">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
              </div>
            </div>
            
            <nav className="flex gap-2 sm:gap-4 h-full flex-1 justify-center max-w-[200px] sm:max-w-none w-full min-w-0">
              <button
                onClick={() => setActiveTab('calc')}
                className={`h-full flex items-center transition-all px-1 sm:px-2 text-xs sm:text-sm truncate min-w-0 ${
                  activeTab === 'calc' 
                    ? 'text-blue-600 border-b-2 border-blue-600 mt-[1px]' 
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Pricing
              </button>
              <button
                onClick={() => setActiveTab('3d')}
                className={`h-full flex items-center transition-all px-1 sm:px-2 text-xs sm:text-sm truncate min-w-0 ${
                  activeTab === '3d' 
                    ? 'text-blue-600 border-b-2 border-blue-600 mt-[1px]' 
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Surface
              </button>
            </nav>

            <button 
              onClick={() => setViewMode('laptop')}
              className="flex items-center gap-1 px-2 py-1.5 rounded-md bg-slate-100 text-slate-600 text-[10px] sm:text-xs font-semibold hover:bg-slate-200 shrink-0"
            >
              <Laptop className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Switch to Laptop</span>
            </button>
          </div>
        </header>

        {/* Mobile Content Area */}
        <main className="flex-1 overflow-auto bg-slate-50 relative">
          {activeTab === 'calc' && <Calculator isMobile={true} />}
          {activeTab === '3d' && <GreeksViewer isMobile={true} />}
        </main>
      </div>
    );
  }

  // Desktop View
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
          <button 
            onClick={() => setViewMode('mobile')}
            className="flex items-center gap-1.5 px-3 py-1.5.bg-white border border-slate-200 rounded-md text-slate-600 text-xs font-semibold hover:bg-slate-50 transition-all mr-2"
          >
            <Smartphone className="w-4 h-4" />
            Mobile View
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-slate-200"></div>
            <span className="text-slate-600">Sid Jain</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex flex-1 overflow-hidden">
        {activeTab === 'calc' && <Calculator isMobile={false} />}
        {activeTab === '3d' && <GreeksViewer isMobile={false} />}
      </main>
    </div>
  );
}
