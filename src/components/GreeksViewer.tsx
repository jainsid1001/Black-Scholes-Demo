import React, { useState, useMemo } from 'react';
import Plot from 'react-plotly.js';
import { generateSurfaceData } from '../lib/blackScholes';
import { ChevronDown } from 'lucide-react';

const GREEK_OPTIONS = [
  { 
    id: 'price', 
    label: 'Call Price', 
    description: "Call Price represents the theoretical value of the option based on the Black-Scholes model. It reflects the expected payoff discounted to present value, factoring in variables like underlying price, strike price, time to expiration, volatility, and the risk-free interest rate.",
    application: "Trading Strategy: Traders compare the theoretical Call Price against the actual market price to identify mispriced options. Buying undervalued options and selling overvalued ones can generate profit. It is not generally used for hedging, but rather as the baseline for assessing fair value."
  },
  { 
    id: 'delta', 
    label: 'Delta (\u0394)', 
    description: "Delta (\u0394) measures the rate of change of the option's theoretical value with respect to changes in the underlying asset's price. A Delta of 0.50 means the option's price will move approximately $0.50 for every $1.00 move in the underlying stock. Call options have a positive Delta between 0 and 1.",
    application: "Hedging & Profit: Delta is actively used to hedge directional risk. By shorting shares of the underlying stock equal to the option's Delta, a trader creates a 'Delta-neutral' portfolio. This protects against small price movements, allowing the trader to isolate and profit from other factors, like volatility or time decay."
  },
  { 
    id: 'gamma', 
    label: 'Gamma (\u0393)', 
    description: "Gamma (\u0393) measures the rate of change in an option's Delta per $1.00 move in the underlying stock. It represents the curvature or convexity of the option's value. Gamma is highest for at-the-money options and decreases as the option moves deeply in or out of the money.",
    application: "Hedging & Profit: Gamma risk (the risk that Delta changes rapidly) is hedged by trading other options rather than underlying shares. A 'Gamma-positive' portfolio benefits from large price swings in either direction, allowing traders to profit from volatile markets regardless of the trend direction."
  },
  { 
    id: 'theta', 
    label: 'Theta (\u0398)', 
    description: "Theta (\u0398) represents the rate of decline in the value of an option due to the passage of time, known as time decay. It is typically expressed as a negative number per day since options lose value as expiration approaches, assuming all other variables remain constant.",
    application: "Hedging & Profit: Options sellers (writers) use Theta to their advantage, profiting as the option loses value over time. Traders seeking to profit from Theta decay write options (like covered calls or iron condors) and collect the premium, hoping the option expires worthless or loses significant value."
  },
  { 
    id: 'vega',  
    label: 'Vega (\u03BD)', 
    description: "Vega (\u03BD) measures an option's sensitivity to changes in the implied volatility of the underlying asset. It represents the amount the option's price will change for a 1% change in implied volatility. Higher volatility increases the likelihood of the option expiring in the money, thus increasing its value.",
    application: "Hedging & Profit: Vega is used to profit from expected changes in market volatility. If a trader expects a major event (like earnings) to increase volatility, they might buy options (Vega positive). To hedge against a drop in volatility, traders can sell options to create a Vega-neutral or negative portfolio."
  },
] as const;

type GreekType = typeof GREEK_OPTIONS[number]['id'];
type ViewMode = GreekType | 'all';

export default function GreeksViewer({ isMobile }: { isMobile?: boolean }) {
  const [viewMode, setViewMode] = useState<ViewMode>('delta');
  const [strikePrice, setStrikePrice] = useState<number>(200);
  
  // Fixed parameters (could be made dynamic later)
  const fixedR = 0.05; // 5%
  const fixedV = 0.20; // 20%
  
  const surfaceDataMap = useMemo(() => {
    if (viewMode === 'all') {
      return GREEK_OPTIONS.reduce((acc, opt) => {
        acc[opt.id] = generateSurfaceData(opt.id, strikePrice, fixedR, fixedV, 25, 25);
        return acc;
      }, {} as Record<GreekType, any>);
    }
    return {
      [viewMode]: generateSurfaceData(viewMode as GreekType, strikePrice, fixedR, fixedV, 50, 50)
    };
  }, [viewMode, strikePrice]);

  const selectedOption = viewMode !== 'all' ? GREEK_OPTIONS.find(o => o.id === viewMode) : null;

  return (
    <div className={`flex flex-col flex-1 w-full h-full p-4 lg:p-6 gap-4 lg:gap-6 bg-slate-50/50 ${isMobile ? 'overflow-y-auto pb-4' : 'overflow-hidden'}`}>
      {/* Top Control Bar */}
      <div className={`bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col items-start gap-4 shrink-0 ${isMobile ? 'p-4' : 'lg:flex-row lg:items-center p-5 justify-between'}`}>
        <div>
          <h1 className={`${isMobile ? 'text-lg' : 'text-xl'} font-bold text-slate-800 tracking-tight`}>Volatility Surface</h1>
          <p className="text-slate-500 text-sm mt-1">Interactive 3D plot evaluating option Greeks over underlying price and time.</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
          <div className="flex flex-col gap-1.5 w-full sm:w-auto">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Greek Selected</label>
            <div className="relative">
              <select
                value={viewMode}
                onChange={(e) => setViewMode(e.target.value as ViewMode)}
                className="w-full sm:w-48 appearance-none bg-slate-50 text-slate-800 border border-slate-200 rounded-lg pl-4 pr-10 py-2.5 text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all cursor-pointer shadow-sm"
              >
                <option value="all">Compare All</option>
                {GREEK_OPTIONS.map(opt => (
                  <option key={opt.id} value={opt.id}>{opt.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 w-full sm:w-auto">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Strike Price (Fixed for Plot)</label>
            <div className="relative flex items-center shadow-sm rounded-lg">
              <span className="absolute left-4 text-slate-400 text-sm font-medium">$</span>
              <input
                type="number"
                min="0.01"
                step="1"
                value={strikePrice}
                onChange={(e) => setStrikePrice(parseFloat(e.target.value) || 0)}
                className="w-full sm:w-36 bg-slate-50 text-slate-800 border border-slate-200 rounded-lg pl-8 pr-3 py-2.5 text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      <div className={`flex flex-1 gap-4 lg:gap-6 ${isMobile ? 'flex-col' : 'flex-row min-h-0 overflow-y-auto'}`}>
        {viewMode === 'all' ? (
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 w-full">
             {GREEK_OPTIONS.map(opt => (
               <div key={opt.id} className="relative bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col p-4 lg:p-6 min-h-[300px]">
                 <h3 className="font-bold text-slate-800 text-sm mb-2 text-center border-b border-slate-100 pb-2">{opt.label}</h3>
                 <div className="flex-1 w-full relative pt-2">
                   <Plot
                     data={[
                       {
                         z: surfaceDataMap[opt.id].z,
                         x: surfaceDataMap[opt.id].x,
                         y: surfaceDataMap[opt.id].y,
                         type: 'surface',
                         colorscale: 'Blues',
                         hovertemplate: 
                           '<b>Stock:</b> $%{x:.2f}<br>' +
                           '<b>Expiry:</b> %{y:.2f} yrs<br>' +
                           '<b>Value:</b> %{z:.5f}<extra></extra>',
                         contours: {
                           z: { show: true, usecolormap: true, highlightcolor: "#3B82F6", project: { z: true } }
                         }
                       } as any
                     ]}
                     layout={{
                       autosize: true,
                       margin: { l: 0, r: 0, b: 0, t: 0 },
                       scene: {
                         xaxis: { title: { text: '' }, gridcolor: '#E2E8F0', zerolinecolor: '#E2E8F0' },
                         yaxis: { title: { text: '' }, gridcolor: '#E2E8F0', zerolinecolor: '#E2E8F0' },
                         zaxis: { title: { text: '' }, gridcolor: '#E2E8F0', zerolinecolor: '#E2E8F0' },
                         camera: {
                           eye: { x: 1.5, y: 1.5, z: 1.2 }
                         }
                       },
                       paper_bgcolor: 'transparent',
                       plot_bgcolor: 'transparent',
                     } as any}
                     useResizeHandler={true}
                     style={{ width: '100%', height: '100%' }}
                     config={{ displayModeBar: false, responsive: true }}
                   />
                 </div>
               </div>
             ))}
          </div>
        ) : (
          <>
            {/* Description Panel */}
            <div className={`bg-white border border-slate-200 rounded-xl shadow-sm p-6 flex flex-col gap-4 ${isMobile ? 'w-full shrink-0' : 'w-1/3 shrink-0 overflow-y-auto'}`}>
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-serif text-xl font-bold">
                {selectedOption?.label.match(/\((.*?)\)/)?.[1] || selectedOption?.label[0]}
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-800 mb-2">{selectedOption?.label}</h2>
                <p className="text-slate-600 leading-relaxed text-sm mb-4">
                  {selectedOption?.description}
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Application</h3>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    {selectedOption?.application}
                  </p>
                </div>
              </div>
            </div>

            {/* 3D PLOT AREA */}
            <div className="relative flex-1 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col items-center justify-center p-2 min-h-[400px]">
              <div className="w-full h-full relative" style={{ minHeight: '400px' }}>
                <Plot
                  data={[
                    {
                      z: surfaceDataMap[viewMode as GreekType].z,
                      x: surfaceDataMap[viewMode as GreekType].x,
                      y: surfaceDataMap[viewMode as GreekType].y,
                      type: 'surface',
                      colorscale: 'Blues',
                      hovertemplate: 
                        '<b>Stock:</b> $%{x:.2f}<br>' +
                        '<b>Expiry:</b> %{y:.2f} yrs<br>' +
                        '<b>Value:</b> %{z:.5f}<extra></extra>',
                      contours: {
                        z: { show: true, usecolormap: true, highlightcolor: "#3B82F6", project: { z: true } }
                      }
                    } as any
                  ]}
                  layout={{
                    autosize: true,
                    margin: { l: 20, r: 20, b: 30, t: 30 },
                    scene: {
                      xaxis: { title: { text: 'Underlying Price ($)' }, gridcolor: '#E2E8F0', zerolinecolor: '#E2E8F0' },
                      yaxis: { title: { text: 'Expiration (Years)' }, gridcolor: '#E2E8F0', zerolinecolor: '#E2E8F0' },
                      zaxis: { title: { text: selectedOption?.label }, gridcolor: '#E2E8F0', zerolinecolor: '#E2E8F0' },
                      camera: {
                        eye: { x: 1.5, y: 1.5, z: 1.2 }
                      }
                    },
                    paper_bgcolor: 'transparent',
                    plot_bgcolor: 'transparent',
                  } as any}
                  useResizeHandler={true}
                  style={{ width: '100%', height: '100%' }}
                  config={{ displayModeBar: false, responsive: true }}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
