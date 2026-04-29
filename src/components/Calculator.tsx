import React, { useState, useEffect } from 'react';
import { calculateBlackScholesCall, type Greeks, calculateD1, calculateD2, normalCdf } from '../lib/blackScholes';
import { BookOpen, Info } from 'lucide-react';

export default function Calculator({ isMobile }: { isMobile?: boolean }) {
  const [S, setS] = useState<number>(210);
  const [K, setK] = useState<number>(200);
  const [t, setT] = useState<number>(0.5); // Years
  const [r, setR] = useState<number>(5); // Percentage
  const [v, setV] = useState<number>(20); // Percentage

  const [results, setResults] = useState<Greeks | null>(null);
  
  // Math breakdown states
  const rate = r / 100;
  const vol = v / 100;
  const isExpired = t <= 0;
  
  const d1 = isExpired ? (S > K ? Infinity : -Infinity) : calculateD1(S, K, t, rate, vol);
  const d2 = isExpired ? d1 : calculateD2(d1, t, vol);
  const Nd1 = isExpired ? (S > K ? 1 : 0) : normalCdf(d1);
  const Nd2 = isExpired ? (S > K ? 1 : 0) : normalCdf(d2);

  useEffect(() => {
    if (S >= 0 && K > 0 && t >= 0 && v >= 0) {
      setResults(calculateBlackScholesCall(S, K, t, rate, vol));
    } else {
      setResults(null);
    }
  }, [S, K, t, rate, vol]);

  return (
    <div className={`flex flex-1 w-full h-full ${isMobile ? 'flex-col overflow-y-auto pb-16' : 'flex-col md:flex-row overflow-hidden'}`}>
      {/* INPUTS PANEL */}
      <aside className={`shrink-0 bg-white border-slate-200 p-6 flex flex-col gap-6 ${isMobile ? 'border-b w-full' : 'w-full md:w-[320px] border-r overflow-y-auto'}`}>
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
              <div className="w-full h-full bg-blue-600"></div>
            </div>
          </div>
        </div>
      </aside>

      {/* RESULTS PANEL */}
      <section className="flex-1 p-6 md:p-8 flex flex-col gap-8 overflow-auto">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Portfolio Risk & Options Metrics</h1>
            <p className="text-slate-500 text-sm">Review calculated Black-Scholes Greeks for the current parameters.</p>
          </div>
        </div>

        {/* MATHEMATICAL BREAKDOWN & CALCULUS */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col gap-6 mt-2">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-bold text-slate-800 tracking-tight">The Black-Scholes PDE & Calculus</h3>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              At the heart of the Black-Scholes model is a partial differential equation (PDE) derived using <strong>Itô's Calculus</strong>. It describes the price evolution of the option over time. By establishing a risk-neutral portfolio to delta-hedge, the stochastic formula eliminates market risk to isolate the fair theoretical price:
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 font-mono text-xs sm:text-sm overflow-x-auto flex justify-center mb-5">
              <div className="whitespace-nowrap">
                <span className="text-slate-500 mr-2">∂V/∂t +</span>
                <span className="text-slate-900 font-bold">½ σ² S² (∂²V/∂S²) </span>
                <span className="text-slate-500 mx-2">+</span>
                <span className="text-slate-900 font-bold">r S (∂V/∂S) </span>
                <span className="text-slate-500 mx-2">−</span>
                <span className="text-slate-900 font-bold">r V</span>
                <span className="text-slate-500 ml-2">= 0</span>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-1">
              Solving this differential equation with boundary conditions for a European option yields the explicit <strong>pricing formula</strong> below.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 font-mono text-sm overflow-x-auto">
            <div className="text-slate-500 mb-2 font-sans text-xs font-bold uppercase tracking-widest">Theoretical Formula</div>
            <div className="mb-6 text-blue-800 text-base flex flex-col gap-2">
              <div>C = S &times; N(d₁) - K &times; e<sup className="text-[10px]">-rt</sup> &times; N(d₂)</div>
              <div className="text-xs text-slate-500">
                d₁ = ( ln(S/K) + (r + σ²/2)t ) / ( σ&radic;t )<br />
                d₂ = d₁ - σ&radic;t
              </div>
            </div>
            
            <div className="text-slate-500 mb-2 font-sans text-xs font-bold uppercase tracking-widest">Interactive Computation</div>
            {isExpired ? (
              <div className="text-slate-700 py-2">
                Option is expired (t = 0). Payoff is simply <strong>Max(0, S - K)</strong>.<br />
                C = Max(0, {S} - {K}) = <strong className="text-indigo-600">${results?.price.toFixed(4)}</strong>
              </div>
            ) : (
              <div className="space-y-3 text-slate-700 whitespace-nowrap min-w-max">
                <div className="flex gap-x-2">
                  <span className="text-slate-400">d₁ = </span> 
                  <span>( ln({S}/{K}) + ({rate} + {vol}² / 2) &times; {t} ) / ( {vol} &times; &radic;{t} )</span>
                  <span>= <strong className="text-slate-900">{d1.toFixed(4)}</strong></span>
                </div>
                <div className="flex gap-x-2">
                  <span className="text-slate-400">d₂ = </span> 
                  <span>{d1.toFixed(4)} - {vol} &times; &radic;{t}</span>
                  <span>= <strong className="text-slate-900">{d2.toFixed(4)}</strong></span>
                </div>
                <div className="pt-3 border-t border-slate-200 mt-2">
                  <span className="text-slate-400">C = </span>
                  {S} &times; N({d1.toFixed(4)}) - {K} &times; e<sup className="text-[10px]">&minus;({rate}&times;{t})</sup> &times; N({d2.toFixed(4)})
                </div>
                <div>
                  <span className="text-slate-400">C = </span>
                  {S} &times; {Nd1.toFixed(4)} - {K} &times; {Math.exp(-rate * t).toFixed(4)} &times; {Nd2.toFixed(4)}
                </div>
                <div>
                  <span className="text-slate-400">C = </span>
                  <strong className="text-indigo-600 text-lg">${results?.price.toFixed(4) || "0.0000"}</strong>
                </div>
              </div>
            )}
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
