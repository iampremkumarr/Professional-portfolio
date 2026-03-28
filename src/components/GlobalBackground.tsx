'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function GlobalBackground({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: -1000, y: -1000 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePosition({ 
      x: e.clientX - rect.left, 
      y: e.clientY - rect.top 
    });
  };

  return (
    <div 
      ref={containerRef} 
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="relative w-full overflow-hidden bg-[#0A0A0A]"
    >
      {/* Base Global Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10 z-0 pointer-events-none" />
      
      {/* Static Sub-Section Radial Meshes */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden mix-blend-screen opacity-60">
        <div className="absolute top-[5%] left-[10%] w-[1000px] h-[1000px] bg-[radial-gradient(circle,rgba(59,130,246,0.15)_0%,transparent_50%)]" />
        <div className="absolute top-[30%] right-[5%] w-[1200px] h-[1200px] bg-[radial-gradient(circle,rgba(168,85,247,0.15)_0%,transparent_50%)]" />
        <div className="absolute top-[60%] left-[15%] w-[1500px] h-[1500px] bg-[radial-gradient(circle,rgba(236,72,153,0.15)_0%,transparent_50%)]" />
        <div className="absolute bottom-[5%] right-[20%] w-[1000px] h-[1000px] bg-[radial-gradient(circle,rgba(59,130,246,0.15)_0%,transparent_50%)]" />
      </div>

      {/* Internal Section Sub-lighting Mask Overlays as requested */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 pointer-events-none z-0 mix-blend-overlay" />

      {/* Subtle Noise Texture overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJub2lzZUZpbHRlciI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuNjUiIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgibm9pc2VGaWx0ZXIpIi8+PC9zdmc+')] opacity-[0.03] mix-blend-overlay pointer-events-none z-0" />

      {/* Global Cursor Spotlight */}
      <motion.div 
        className="absolute w-[800px] h-[800px] rounded-full bg-white/[0.04] blur-[120px] pointer-events-none z-0"
        animate={{ 
          x: mousePosition.x - 400, 
          y: mousePosition.y - 400,
          opacity: isHovering ? 1 : 0
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.5 }}
      />
      
      {/* Content Rendering Layer */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
}
