
import React, { useState, useEffect, useCallback } from 'react';
import { ALL_E96_VALUES, findClosestResistorIndex, formatResistor } from './constants';
import DividerDiagram from './components/DividerDiagram';

const App: React.FC = () => {
  const [vin, setVin] = useState<number>(12);
  const [targetVout, setTargetVout] = useState<number>(5);
  const [r1Idx, setR1Idx] = useState<number>(-1);
  const [r2Idx, setR2Idx] = useState<number>(-1);
  const [actualVout, setActualVout] = useState<number>(0);

  // Function to perform the initial matching
  const matchResistors = useCallback(() => {
    if (vin <= 0 || targetVout <= 0 || targetVout >= vin) {
      return;
    }

    const targetRatio = targetVout / (vin - targetVout); // R2 / R1 = targetVout / (vin - targetVout)
    let bestR1Idx = -1;
    let bestR2Idx = -1;
    let minDiff = Infinity;

    // We search through ALL_E96_VALUES where R1 > 10000 (Requirement 9)
    // Find index for 10k
    const startIdx = ALL_E96_VALUES.findIndex(v => v >= 10000);
    const cappedStartIdx = startIdx === -1 ? 0 : startIdx;

    // Search for the best pair
    // Optimization: we don't need to iterate all R1s, but we'll scan a reasonable range
    for (let i = cappedStartIdx; i < ALL_E96_VALUES.length; i++) {
      const r1 = ALL_E96_VALUES[i];
      const idealR2 = r1 * targetRatio;
      const j = findClosestResistorIndex(idealR2);
      const r2 = ALL_E96_VALUES[j];
      
      const vOut = vin * (r2 / (r1 + r2));
      const diff = Math.abs(vOut - targetVout);

      if (diff < minDiff) {
        minDiff = diff;
        bestR1Idx = i;
        bestR2Idx = j;
      }
      
      // Stop search if we're basically perfect to avoid massive iterations
      if (diff < 0.0001) break;
    }

    if (bestR1Idx !== -1 && bestR2Idx !== -1) {
      setR1Idx(bestR1Idx);
      setR2Idx(bestR2Idx);
    }
  }, [vin, targetVout]);

  // Handle value adjustment (Requirement 8, 10)
  const adjustResistors = (step: number) => {
    setR1Idx(prev => {
      const next = prev + step;
      return next >= 0 && next < ALL_E96_VALUES.length ? next : prev;
    });
    setR2Idx(prev => {
      const next = prev + step;
      return next >= 0 && next < ALL_E96_VALUES.length ? next : prev;
    });
  };

  // Run initial match when inputs change
  useEffect(() => {
    matchResistors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vin, targetVout]);

  // Calculate actual voltage whenever indices change
  useEffect(() => {
    if (r1Idx !== -1 && r2Idx !== -1) {
      const r1 = ALL_E96_VALUES[r1Idx];
      const r2 = ALL_E96_VALUES[r2Idx];
      setActualVout(vin * (r2 / (r1 + r2)));
    }
  }, [r1Idx, r2Idx, vin]);

  const currentR1 = r1Idx !== -1 ? ALL_E96_VALUES[r1Idx] : 0;
  const currentR2 = r2Idx !== -1 ? ALL_E96_VALUES[r2Idx] : 0;

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="orbitron text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          VOLTAGE DIVIDER PRO
        </h1>
        <p className="text-slate-400 mt-2 text-sm tracking-widest uppercase">Precision Resistance Matching Tool (E96 Series)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left: Input Panel */}
        <div className="space-y-6">
          <div className="glass p-8 rounded-2xl glow-border">
            <h2 className="text-lg font-bold mb-6 text-cyan-300 flex items-center gap-2">
              <i className="fas fa-microchip"></i> Parameters
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 uppercase mb-1 ml-1">Input Voltage (Vin)</label>
                <div className="relative">
                  <input 
                    type="number" 
                    step="0.1"
                    value={vin}
                    onChange={(e) => setVin(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                  <span className="absolute right-4 top-3 text-slate-500">V</span>
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 uppercase mb-1 ml-1">Target Output (Vout)</label>
                <div className="relative">
                  <input 
                    type="number" 
                    step="0.1"
                    value={targetVout}
                    onChange={(e) => setTargetVout(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                  <span className="absolute right-4 top-3 text-slate-500">V</span>
                </div>
              </div>

              {targetVout >= vin && (
                <p className="text-red-400 text-xs mt-2 italic">Error: Vout must be less than Vin.</p>
              )}
            </div>
          </div>

          <div className="glass p-8 rounded-2xl flex flex-col items-center">
            <h2 className="text-lg font-bold mb-6 text-cyan-300 w-full flex items-center gap-2">
              <i className="fas fa-sliders"></i> Adjuster
            </h2>

            <div className="grid grid-cols-2 gap-8 w-full mb-8">
              <div className="text-center">
                <div className="text-[10px] text-slate-500 uppercase mb-1">Resistor R1</div>
                <div className="text-2xl font-bold orbitron text-white">
                  {formatResistor(currentR1)} <span className="text-sm text-slate-500">Ω</span>
                </div>
              </div>
              <div className="text-center">
                <div className="text-[10px] text-slate-500 uppercase mb-1">Resistor R2</div>
                <div className="text-2xl font-bold orbitron text-white">
                  {formatResistor(currentR2)} <span className="text-sm text-slate-500">Ω</span>
                </div>
              </div>
            </div>

            {/* Sync Control Buttons */}
            <div className="flex flex-col gap-4 w-full">
               <div className="flex justify-between items-center bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                  <div className="text-xs text-slate-400 font-bold uppercase">Sync Step</div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => adjustResistors(-1)}
                      className="w-10 h-10 flex items-center justify-center bg-slate-700 hover:bg-cyan-600 rounded-lg transition-colors group"
                      title="Step Down"
                    >
                      <i className="fas fa-minus text-sm group-active:scale-90"></i>
                    </button>
                    <button 
                      onClick={() => adjustResistors(1)}
                      className="w-10 h-10 flex items-center justify-center bg-slate-700 hover:bg-cyan-600 rounded-lg transition-colors group"
                      title="Step Up"
                    >
                      <i className="fas fa-plus text-sm group-active:scale-90"></i>
                    </button>
                  </div>
               </div>

               <div className="flex justify-between items-center bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                  <div className="text-xs text-slate-400 font-bold uppercase">Fast Step</div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => adjustResistors(-10)}
                      className="px-4 py-2 flex items-center justify-center bg-slate-700 hover:bg-blue-600 rounded-lg transition-colors font-bold text-xs"
                    >
                      --
                    </button>
                    <button 
                      onClick={() => adjustResistors(10)}
                      className="px-4 py-2 flex items-center justify-center bg-slate-700 hover:bg-blue-600 rounded-lg transition-colors font-bold text-xs"
                    >
                      ++
                    </button>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Right: Visualization Panel */}
        <div className="space-y-8">
          <DividerDiagram 
            r1Value={formatResistor(currentR1)} 
            r2Value={formatResistor(currentR2)} 
            vIn={vin} 
            vOut={actualVout} 
          />

          <div className="glass p-8 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <i className="fas fa-chart-line text-6xl"></i>
            </div>
            
            <h2 className="text-lg font-bold mb-4 text-cyan-300 flex items-center gap-2">
              <i className="fas fa-bolt"></i> Real-time Analysis
            </h2>
            
            <div className="space-y-6">
              <div className="flex justify-between items-end border-b border-slate-700 pb-4">
                <span className="text-slate-400 text-sm">Actual Vout:</span>
                <span className="text-3xl font-bold orbitron text-cyan-400">
                  {actualVout.toFixed(4)} <span className="text-sm font-normal text-slate-500">V</span>
                </span>
              </div>

              <div className="flex justify-between items-end border-b border-slate-700 pb-4">
                <span className="text-slate-400 text-sm">Target Error:</span>
                <span className={`text-xl font-bold orbitron ${Math.abs(actualVout - targetVout) < 0.01 ? 'text-green-400' : 'text-yellow-400'}`}>
                  {((Math.abs(actualVout - targetVout) / targetVout) * 100).toFixed(4)} <span className="text-sm font-normal text-slate-500">%</span>
                </span>
              </div>

              <div className="flex justify-between items-end">
                <span className="text-slate-400 text-sm">Total Resistance:</span>
                <span className="text-lg font-bold orbitron text-slate-300">
                  {formatResistor(currentR1 + currentR2)} <span className="text-sm font-normal text-slate-500">Ω</span>
                </span>
              </div>

              <div className="mt-4 p-4 bg-cyan-950/20 border border-cyan-900/50 rounded-lg text-[10px] text-cyan-400 leading-relaxed uppercase tracking-tighter">
                Matched using standard E96 (1%) tolerance table. 
                Initial lookup biased for R1 &gt; 10kΩ.
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-16 text-center text-slate-600 text-xs">
        <p>© 2024 PRECISION ELECTRONICS - DESIGNED FOR ENGINEERS</p>
      </footer>
    </div>
  );
};

export default App;
