import React, { useState, useEffect } from 'react';
import { calculateBlackScholesCall, type Greeks } from '../lib/blackScholes';

export default function Calculator() {
  const [S, setS] = useState<number>(210);
  const [K, setK] = useState<number>(200);
  const [t, setT] = useState<number>(0.5); // Years
  const [r, setR] = useState<number>(5); // Percentage
  const [v, setV] = useState<number>(20); // Percentage

  const [results, setResults] = useState<Greeks | null>(null);

  useEffect(() => {
    // Convert percentages to decimals
    const rate = r / 100;
    const vol = v / 100;
    
    if (S >= 0 && K > 0 && t >= 0 && v >= 0) {
      setResults(calculateBlackScholesCall(S, K, t, rate, vol));
    } else {
      setResults(null);
    }
  }, [S, K, t, r, v]);

  return (
    <div className="flex flex-col md:flex-row flex-1 w-full h-full overflow-hidden">
      {/* INPUTS PANEL */}
      <aside className="w-[320px] shrink-0 bg-white border-r border-slate-200 p-6 flex flex-col gap-6 overflow-y-auto">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Pricing Parameters</h2>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 uppercase">
                Underlying Asset (Spot)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-slate-400 text-sm">$</span>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={S}
                  onChange={(e) => setS(parseFloat(e.target.value) || 0)}
                  className="w-full pl-7 pr-3 py-2 bg-slate-50 border border-slate-200 rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 uppercase">
                Strike Price (Fixed)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-slate-400 text-sm">$</span>
                <input
                  type="number"
                  min="0.01"
                  step="1"
                  value={K}
                  onChange={(e) => setK(parseFloat(e.target.value) || 0)}
                  className="w-full pl-7 pr-3 py-2 bg-slate-50 border border-slate-200 rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 uppercase">
                Time (Years)
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="0"
                  max="10"
                  step="0.1"
                  value={t}
                  onChange={(e) => setT(parseFloat(e.target.value) || 0)}
                  className="w-full pl-3 pr-3 py-2 bg-slate-50 border border-slate-200 rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 uppercase">Risk Free (r)</label>
                <div className="relative">
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={r}
                    onChange={(e) => setR(parseFloat(e.target.value) || 0)}
                    className="w-full pl-3 pr-7 py-2 bg-slate-50 border border-slate-200 rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                  <span className="absolute right-3 top-2 text-slate-400 text-xs">%</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 uppercase">Volatility (σ)</label>
                <div className="relative">
                  <input
                    type="number"
                    min="0.1"
                    step="1"
                    value={v}
                    onChange={(e) => setV(parseFloat(e.target.value) || 0)}
                    className="w-full pl-3 pr-7 py-2 bg-slate-50 border border-slate-200 rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                  <span className="absolute right-3 top-2 text-slate-400 text-xs">%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto border-t border-slate-200 pt-4">
          <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg">
            <div className="flex justify-between items-end mb-2">
              <span className="text-xs font-bold text-blue-800 uppercase">Black-Scholes Price</span>
              <span className="text-2xl font-mono font-bold text-blue-900 leading-none">
                ${results?.price.toFixed(4) || "0.0000"}
              </span>
            </div>
            <div className="h-1 bg-blue-200 rounded-full overflow-hidden">
              <div className="w-2/3 h-full bg-blue-600"></div>
            </div>
          </div>
        </div>
      </aside>

      {/* RESULTS PANEL */}
      <section className="flex-1 p-8 flex flex-col gap-6 overflow-auto">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Portfolio Risk & Options Metrics</h1>
            <p className="text-slate-500 text-sm">Review calculated Black-Scholes Greeks for the current parameters.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <GreekCard 
            title="Delta / Beta" 
            value={results?.delta} 
            description="delta equiv" 
            colorClass="text-emerald-600" 
          />
          <GreekCard 
            title="Gamma" 
            value={results?.gamma} 
            description="curvature" 
            colorClass="text-blue-600" 
          />
          <GreekCard 
            title="Theta" 
            value={results?.theta} 
            description="decay" 
            colorClass="text-rose-600" 
          />
          <GreekCard 
            title="Vega" 
            value={results?.vega} 
            description="vol sensitivity" 
            colorClass="text-blue-600" 
          />
        </div>
      </section>
    </div>
  );
}

function GreekCard({ title, value, description, colorClass }: { title: string; value?: number; description: string; colorClass: string }) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col shadow-sm">
      <span className="text-[10px] font-bold text-slate-400 uppercase">{title} ({description})</span>
      <span className={`text-2xl font-mono font-bold mt-1 ${colorClass}`}>
        {value === undefined ? "—" : value.toFixed(5)}
      </span>
    </div>
  );
}
