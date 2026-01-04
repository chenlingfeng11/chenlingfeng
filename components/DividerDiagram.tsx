
import React from 'react';

interface DividerDiagramProps {
  r1Value: string;
  r2Value: string;
  vIn: number;
  vOut: number;
}

const DividerDiagram: React.FC<DividerDiagramProps> = ({ r1Value, r2Value, vIn, vOut }) => {
  return (
    <div className="flex flex-col items-center justify-center p-6 glass rounded-2xl">
      <h3 className="text-xs font-bold mb-4 uppercase tracking-widest text-cyan-400">Circuit Schematic</h3>
      <svg width="240" height="300" viewBox="0 0 240 300" className="drop-shadow-[0_0_10px_rgba(34,211,238,0.4)]">
        {/* Lines */}
        <line x1="120" y1="20" x2="120" y2="60" stroke="#38bdf8" strokeWidth="3" />
        <line x1="120" y1="110" x2="120" y2="150" stroke="#38bdf8" strokeWidth="3" />
        <line x1="120" y1="200" x2="120" y2="240" stroke="#38bdf8" strokeWidth="3" />
        <line x1="120" y1="150" x2="200" y2="150" stroke="#38bdf8" strokeWidth="3" />
        <line x1="200" y1="150" x2="200" y2="180" stroke="#38bdf8" strokeWidth="3" />
        
        {/* R1 Body */}
        <rect x="100" y="60" width="40" height="50" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
        <text x="145" y="90" fill="#e2e8f0" fontSize="14" fontWeight="bold">R1</text>
        <text x="145" y="105" fill="#94a3b8" fontSize="10">{r1Value}Ω</text>

        {/* R2 Body */}
        <rect x="100" y="150" width="40" height="50" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
        <text x="145" y="180" fill="#e2e8f0" fontSize="14" fontWeight="bold">R2</text>
        <text x="145" y="195" fill="#94a3b8" fontSize="10">{r2Value}Ω</text>
        
        {/* Ground */}
        <line x1="100" y1="240" x2="140" y2="240" stroke="#38bdf8" strokeWidth="3" />
        <line x1="105" y1="248" x2="135" y2="248" stroke="#38bdf8" strokeWidth="2" />
        <line x1="115" y1="256" x2="125" y2="256" stroke="#38bdf8" strokeWidth="1" />

        {/* Labels */}
        <text x="80" y="30" fill="#38bdf8" fontSize="12" fontWeight="bold">Vin ({vIn}V)</text>
        <text x="210" y="200" fill="#22d3ee" fontSize="12" fontWeight="bold">Vout</text>
        <text x="210" y="215" fill="#94a3b8" fontSize="10">({vOut.toFixed(3)}V)</text>

        {/* Input/Output markers */}
        <circle cx="120" cy="20" r="5" fill="#38bdf8" />
        <circle cx="200" cy="180" r="5" fill="#22d3ee" />
      </svg>
    </div>
  );
};

export default DividerDiagram;
