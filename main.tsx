import { motion } from 'motion/react';
import React, { useEffect, useState } from 'react';

export default function BackgroundGlow() {
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <div 
        className="fixed inset-0 w-full h-full pointer-events-none z-0" 
        style={{ background: 'radial-gradient(circle at 70% 30%, #1a2a40 0%, #050a10 70%)' }}
      ></div>
      <div 
        className="fixed inset-0 w-full h-full pointer-events-none z-0" 
        style={{ 
          backgroundImage: 'linear-gradient(rgba(0,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.03) 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }}
      ></div>
      <motion.div
        className="fixed rounded-full pointer-events-none z-50"
        style={{
          width: 300,
          height: 300,
          background: 'radial-gradient(circle, rgba(0,242,255,0.05) 0%, transparent 70%)',
          left: mousePos.x - 150,
          top: mousePos.y - 150,
        }}
      />
    </>
  );
}
