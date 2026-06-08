import { motion } from 'motion/react';
import React from 'react';
import { systems } from '../data/systems';

interface MapScreenProps {
  completedSystems: number[];
  placementDone: boolean;
  onSelectSystem: (id: number) => void;
  onSkillCheck: () => void;
  onBack: () => void;
}

export default function MapScreen({ completedSystems, placementDone, onSelectSystem, onSkillCheck, onBack }: MapScreenProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 overflow-y-auto"
    >
      <div className="w-full max-w-[1024px]">
        <div className="flex items-center gap-4 py-6 border-b border-white/10 mb-12 shrink-0 bg-[#0a141e]/50 px-8 backdrop-blur-[10px] rounded-t-sm shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          <button onClick={onBack} className="px-6 py-2 text-xs uppercase tracking-widest font-orbitron border border-white/20 text-white/70 hover:text-white hover:border-cyan-400 transition-colors">
            ❮❮ TITLE
          </button>
          
          <div className="flex-1 flex items-center gap-3 justify-center">
             <div className="w-3 h-3 bg-cyan-400 rotate-45 shadow-[0_0_10px_#00f2ff]"></div>
             <div className="font-orbitron font-bold text-lg text-cyan-400 tracking-widest uppercase">
               Archipelago Network
             </div>
          </div>
          
          <button onClick={onSkillCheck} className="px-6 py-2 text-xs uppercase tracking-widest font-orbitron border border-cyan-400 text-black bg-cyan-400 hover:shadow-[0_0_15px_rgba(0,242,255,0.4)] transition-all">
            SKILL CHECK
          </button>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 px-4">
          {systems.map((sys, i) => {
            const completed = completedSystems.includes(sys.id);
            const hasContent = sys.steps.length > 1; // More than just the locked text
            const seqLocked = i > 0 && !completedSystems.includes(systems[i-1].id) && !placementDone;
            const accessible = hasContent && !seqLocked;

            let statusText = 'START SYSTEM';
            let statusColor = 'text-cyan-400';
            if (completed) { statusText = '✓ RESTORED'; statusColor = 'text-green-400'; }
            else if (!hasContent) { statusText = 'OFFLINE'; statusColor = 'text-gray-500'; }
            else if (seqLocked) { statusText = 'LOCKED'; statusColor = 'text-gray-500'; }

            return (
              <motion.button
                key={sys.id}
                whileHover={accessible ? { y: -4, scale: 1.02 } : {}}
                onClick={() => accessible && onSelectSystem(sys.id)}
                disabled={!accessible}
                className={`flex flex-col items-center justify-center p-8 bg-[#0a141e]/80 backdrop-blur-[10px] border rounded-sm transition-all relative overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)] ${
                  accessible ? 'border-cyan-400/30 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(0,242,255,0.4)] cursor-pointer' : 'border-white/5 opacity-60 cursor-not-allowed'
                }`}
                style={{ borderColor: completed ? `${sys.color}88` : undefined }}
              >
                {accessible && <div className="absolute top-[-1px] left-0 w-8 h-[2px] bg-cyan-400"></div>}
                
                <div className="text-4xl mb-6 opacity-90">{sys.emoji}</div>
                <div className="font-orbitron font-bold text-sm mb-2 tracking-widest uppercase text-white/90 text-center">{sys.island}</div>
                <div className="text-[11px] text-cyan-400/80 mb-6 text-center h-8 flex items-center leading-[1.4] uppercase">{sys.subtitle}</div>
                <div className={`text-[10px] font-bold mt-auto uppercase tracking-widest ${statusColor}`}>{statusText}</div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
