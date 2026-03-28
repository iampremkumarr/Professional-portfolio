'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import MagneticButton from './MagneticButton';

const socials = [
  { name: "Email", url: "https://mail.google.com/mail/?view=cm&fs=1&to=iamprem.kumarp@gmail.com" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/iampremkumarr/" },
  { name: "GitHub", url: "https://github.com/iampremkumarr" },
];

export default function CTA() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section 
      ref={containerRef} 
      className="relative w-full min-h-screen bg-transparent text-white px-8 py-32 flex items-center justify-center overflow-hidden z-10"
    >
      {/* Immersive gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10 z-0" />
      

      
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJub2lzZUZpbHRlciI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuNjUiIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgibm9pc2VGaWx0ZXIpIi8+PC9zdmc+')] opacity-[0.03] mix-blend-overlay pointer-events-none z-0" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="group w-full max-w-4xl rounded-[2.5rem] bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20 border border-white/10 p-12 md:p-24 flex flex-col items-center text-center relative overflow-hidden backdrop-blur-xl hover:border-white/20 transition-all duration-700"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.3)_0%,transparent_70%)] group-hover:bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.4)_0%,transparent_70%)] blur-3xl z-0 pointer-events-none transition-all duration-1000" />
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay pointer-events-none z-0" />
        
        <div className="relative z-10 flex flex-col items-center">
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-tight">
            Let&apos;s build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-[0_0_30px_rgba(168,85,247,0.4)]">extraordinary.</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-neutral-300 max-w-2xl mb-12 leading-relaxed drop-shadow-md">
            Open to internships, full-time roles, and freelance collaborations. 
            Let&apos;s create the web of tomorrow, together.
          </p>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-6 items-center mb-16"
        >
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=iamprem.kumarp@gmail.com" target="_blank" rel="noopener noreferrer">
            <MagneticButton primary>
              Contact Me
            </MagneticButton>
          </a>
          <a href="/PremResume.pdf" target="_blank" rel="noopener noreferrer">
            <MagneticButton>
              Download Resume
            </MagneticButton>
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4 md:gap-8"
        >
          {socials.map((social) => (
             <a 
               key={social.name} 
               href={social.url}
               className="text-neutral-400 hover:text-white font-mono tracking-widest uppercase text-sm px-4 py-2 rounded-full border border-transparent hover:border-white/20 hover:bg-white/5 transition-all duration-300"
             >
               {social.name}
             </a>
          ))}
        </motion.div>
        <h3 className='text-center text-neutral-500 text-sm font-mono mt-10 mb-2 uppercase tracking-widest group-hover:text-blue-400 transition-colors'>© 2026 PREM KUMAR P</h3>
      </motion.div>
      
    </section>
    
  );
}
