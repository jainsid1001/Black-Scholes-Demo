import React, { useState, useMemo } from 'react';
import Plot from 'react-plotly.js';
import { generateSurfaceData } from '../lib/blackScholes';
import { ChevronDown } from 'lucide-react';

const GREEK_OPTIONS = [
  { id: 'price', label: 'Call Price' },
  { id: 'delta', label: 'Delta (\u0394)' },
  { id: 'gamma', label: 'Gamma (\u0393)' },
  { id: 'theta', label: 'Theta (\u0398)' },
  { id: 'vega',  label: 'Vega (\u03BD)' },
] as const;

type GreekType = typeof GREEK_OPTIONS[number]['id'];

export default function GreeksViewer({ isMobile }: { isMobile?: boolean }) {
  const [selectedGreek, setSelectedGreek] = useState<GreekType>('delta');
  const [strikePrice, setStrikePrice] = useState<number>(200);
  
  // Fixed parameters (could be made dynamic later)
  const fixedR = 0.05; // 5%
  const fixedV = 0.20; // 20%
  
  const surfaceData = useMemo(() => {
    return generateSurfaceData(selectedGreek, strikePrice, fixedR, fixedV, 50, 50);
  }, [selectedGreek, strikePrice]);

  return (
    <div className={`flex flex-col flex-1 w-full h-full p-4 lg:p-6 gap-4 lg:gap-6 bg-slate-50/50 ${isMobile ? 'overflow-y-auto pb-20' : 'overflow-hidden'}`}>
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
                value={selectedGreek}
                onChange={(e) => setSelectedGreek(e.target.value as GreekType)}
                className="w-full sm:w-48 appearance-none bg-slate-50 text-slate-800 border border-slate-200 rounded-lg pl-4 pr-10 py-2.5 text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all cursor-pointer shadow-sm"
              >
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

      {/* 3D PLOT AREA */}
      <div className="relative flex-1 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col items-center justify-center p-2 min-h-[400px]">
        <div className="w-full h-full relative" style={{ minHeight: '400px' }}>
          <Plot
            data={[
              {
                z: surfaceData.z,
                x: surfaceData.x,
                y: surfaceData.y,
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
                zaxis: { title: { text: GREEK_OPTIONS.find(o => o.id === selectedGreek)?.label }, gridcolor: '#E2E8F0', zerolinecolor: '#E2E8F0' },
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
    </div>
  );
}
