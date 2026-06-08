import { motion } from 'motion/react';
import React, { useState } from 'react';
import { placementQuiz } from '../data/placement';

interface SkillCheckProps {
  onComplete: (score: number) => void;
  onBack: () => void;
}

export default function SkillCheck({ onComplete, onBack }: SkillCheckProps) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [chosen, setChosen] = useState<number | null>(null);

  const q = placementQuiz[idx];
  const isComplete = idx >= placementQuiz.length;

  const handleAnswer = (i: number) => {
    if (answered) return;
    setAnswered(true);
    setChosen(i);
    if (i === q.a) setScore(s => s + 1);
  };

  const handleNext = () => {
    setIdx(i => i + 1);
    setAnswered(false);
    setChosen(null);
  };

  if (isComplete) {
    let recName = '';
    let recDesc = '';
    if (score <= 4) { recName = 'Boot Isle'; recDesc = 'Start from the beginning — every great FTC programmer started right here.'; }
    else if (score <= 8) { recName = 'Gear Atoll'; recDesc = 'You know the OpMode basics. Jump into driving code and gamepad control.'; }
    else if (score <= 12) { recName = 'Canopy Peak'; recDesc = 'Strong fundamentals! Challenge yourself with mecanum drive and the 4-motor formula.'; }
    else if (score <= 16) { recName = 'Sundown Reach'; recDesc = 'You\'re experienced. Dive into autonomous mode, encoders, and precise movement.'; }
    else { recName = 'Aurora Spire'; recDesc = 'Impressive knowledge. Head to the most advanced island — sensors and real-time feedback.'; }

    return (
      <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="absolute inset-0 z-10 flex flex-col p-6 overflow-y-auto items-center">
         <div className="max-w-2xl w-full mt-20 text-center">
            <h2 className="text-3xl font-orbitron text-gold mb-4">Assessment Complete!</h2>
            <div className="text-6xl font-orbitron text-cyan-400 my-8">{score} / {placementQuiz.length}</div>
            <p className="text-gray-300 text-lg mb-8">{recDesc}</p>
            <div className="bg-cyan-400/10 border border-cyan-400/30 rounded-xl p-6 mb-8 text-cyan-400">
               <div className="text-sm uppercase tracking-widest text-cyan-400/60 mb-2">Recommended Starting Island</div>
               <div className="text-2xl font-bold font-orbitron">{recName}</div>
            </div>
            <button onClick={() => onComplete(score)} className="px-8 py-4 bg-cyan-400 text-black font-orbitron font-bold rounded-xl hover:bg-cyan-300 transition-colors w-full sm:w-auto">
              RETURN TO MAP
            </button>
         </div>
      </motion.div>
    );
  }

  const pct = (idx / placementQuiz.length) * 100;

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="absolute inset-0 z-10 flex flex-col items-center p-6 overflow-y-auto">
      <div className="max-w-2xl w-full">
        <div className="flex items-center gap-4 py-4 mb-8">
          <button onClick={onBack} className="text-gray-400 hover:text-white transition-colors">← Cancel</button>
          <div className="flex-1"></div>
          <div className="font-orbitron text-cyan-400 tracking-widest">SKILL CHECK</div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-md">
          <div className="w-full h-1 bg-white/10 rounded-full mb-8 overflow-hidden">
            <div className="h-full bg-cyan-400 transition-all duration-300" style={{ width: `${pct}%` }}></div>
          </div>
          
          <div className="text-xs text-gray-500 uppercase tracking-widest mb-4">Question {idx + 1} of {placementQuiz.length} • {q.topic}</div>
          <div className="text-xl text-white mb-8 leading-relaxed">{q.q}</div>

          <div className="flex flex-col gap-3">
            {q.opts.map((opt, i) => {
              let bg = 'bg-white/5 hover:bg-cyan-400/10';
              let border = 'border-white/10 hover:border-cyan-400/40';
              let text = 'text-gray-300';
              
              if (answered) {
                if (i === q.a) {
                  bg = 'bg-green-400/20'; border = 'border-green-400'; text = 'text-green-400';
                } else if (i === chosen) {
                  bg = 'bg-red-400/20'; border = 'border-red-400'; text = 'text-red-400';
                } else {
                  bg = 'bg-white/5 opacity-50'; border = 'border-transparent';
                }
              }

              return (
                <button
                  key={i}
                  disabled={answered}
                  onClick={() => handleAnswer(i)}
                  className={`p-4 text-left rounded-xl border transition-all duration-200 ${bg} ${border} ${text}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {answered && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={handleNext}
              className="mt-8 w-full py-4 bg-cyan-400 text-black font-bold rounded-xl hover:bg-cyan-300 transition-colors"
            >
              NEXT →
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
