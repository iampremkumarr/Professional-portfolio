'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function MagneticButton({ children, primary = false, className = "" }: { children: React.ReactNode, primary?: boolean, className?: string }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  const handleMouse = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = e.currentTarget.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };
  
  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`group relative px-8 py-4 rounded-full font-semibold text-lg overflow-hidden transition-all duration-500 ease-[0.22,1,0.36,1] cursor-pointer border hover:scale-105 hover:-translate-y-1 ${
        primary 
          ? 'bg-gradient-to-r from-blue-500 via-cyan-500 to-emerald-400 text-white border-transparent hover:brightness-125 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_40px_rgba(16,185,129,0.5)]' 
          : 'bg-transparent text-white border-white/20 hover:border-purple-400/80 hover:bg-white/[0.05] shadow-[0_0_15px_rgba(255,255,255,0.02)] hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]'
      } ${className}`}
    >
      <span className="relative z-10">{children}</span>
      {primary && (
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none" />
      )}
    </motion.button>
  );
}
