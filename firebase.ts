import { motion } from 'motion/react';
import React from 'react';
import { useAuth } from '../contexts/AuthContext';

interface TitleScreenProps {
  onStart: () => void;
  onSkillCheck: () => void;
  onLeaderboard: () => void;
}

export default function TitleScreen({ onStart, onSkillCheck, onLeaderboard }: TitleScreenProps) {
  const { user, signInWithGoogle, logOut } = useAuth();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6"
    >
      <div className="absolute top-4 right-4 flex gap-4">
        <button 
          onClick={onLeaderboard}
          className="px-4 py-2 text-xs font-orbitron tracking-widest border border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 rounded uppercase transition-colors"
        >
          Leaderboard
        </button>
        {user ? (
          <button 
            onClick={logOut}
            className="px-4 py-2 text-xs font-orbitron tracking-widest border border-white/20 text-white/70 hover:text-white hover:border-white/50 rounded uppercase transition-colors"
          >
            Sign Out
          </button>
        ) : (
          <button 
            onClick={signInWithGoogle}
            className="px-4 py-2 text-xs font-orbitron tracking-widest bg-white text-black hover:bg-gray-200 rounded uppercase transition-colors"
          >
            Sign In with Google
          </button>
        )}
      </div>

      <div className="text-center">
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="font-orbitron text-5xl md:text-7xl font-black text-cyan-400 mb-4 tracking-widest text-shadow-glow"
        >
          SKY ARCHIPELAGO
        </motion.h1>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-cyan-400/80 text-sm md:text-base tracking-[0.2em] mb-16 uppercase font-light"
        >
          RESTORE THE SYSTEMS. SAVE THE ISLANDS.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <button 
            onClick={onStart}
            className="px-10 py-4 font-orbitron font-bold text-sm tracking-[0.2em] bg-cyan-400 text-[#050a10] rounded-sm shadow-[0_0_20px_rgba(0,242,255,0.4)] hover:shadow-[0_0_30px_rgba(0,242,255,0.6)] hover:-translate-y-1 transition-all uppercase"
          >
            BEGIN EXPEDITION
          </button>
          
          <button 
            onClick={onSkillCheck}
            className="px-10 py-4 font-orbitron font-bold text-sm tracking-[0.2em] bg-transparent border border-white/30 text-white/80 rounded-sm hover:border-cyan-400 hover:text-cyan-400 transition-all uppercase"
          >
            SKILL CHECK
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
