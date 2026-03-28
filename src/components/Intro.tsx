'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import MagneticButton from './MagneticButton';

export default function Intro() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <section ref={containerRef} className="relative z-10 w-full bg-transparent text-white pt-24 pb-32 px-8 md:px-24">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
        {/* LEFT */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 drop-shadow-[0_0_20px_rgba(59,130,246,0.3)]">
              PREM KUMAR P
            </h1>
            <p className="text-2xl md:text-3xl font-bold text-neutral-300 mb-6">
              Software Engineer <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]">&</span> Data Enthusiast
            </p>
            <div className="flex items-center gap-3 text-neutral-400 text-sm md:text-base font-medium bg-white/[0.03] w-max px-4 py-2 border border-white/10 rounded-full">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              Available for internships & entry-level roles • Open to relocation
            </div>
          </motion.div>
          
          <motion.div className="flex flex-wrap gap-4 mt-8" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
            <a href="/PremResume.pdf" target="_blank" rel="noopener noreferrer">
              <MagneticButton primary>Download Resume</MagneticButton>
            </a>
            <a href="#projects">
              <MagneticButton>View Projects</MagneticButton>
            </a>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=iamprem.kumarp@gmail.com" target="_blank" rel="noopener noreferrer">
              <MagneticButton>Contact</MagneticButton>
            </a>
          </motion.div>
        </div>

        {/* RIGHT */}
        <motion.div 
          className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6"
          initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
           {/* Phone */}
           <div className="relative group overflow-hidden p-6 rounded-3xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 backdrop-blur-xl transition-all duration-500 ease-[0.22,1,0.36,1] hover:scale-[1.02] hover:-translate-y-2 hover:border-blue-400/40 hover:shadow-[0_0_40px_rgba(59,130,246,0.2)] flex flex-col justify-center">
             <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />
             <div className="relative z-10">
               <div className="text-neutral-500 text-sm font-mono mb-2 uppercase tracking-widest group-hover:text-blue-400 transition-colors">Phone</div>
               <div className="text-lg font-medium text-neutral-200 group-hover:text-white">+91 7904845242</div> 
             </div>
           </div>
           
           {/* Email */}
           <div className="relative group overflow-hidden p-6 rounded-3xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 backdrop-blur-xl transition-all duration-500 ease-[0.22,1,0.36,1] hover:scale-[1.02] hover:-translate-y-2 hover:border-purple-400/40 hover:shadow-[0_0_40px_rgba(168,85,247,0.2)] flex flex-col justify-center">
             <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />
             <div className="relative z-10">
               <div className="text-neutral-500 text-sm font-mono mb-2 uppercase tracking-widest group-hover:text-purple-400 transition-colors">Email</div>
               <div className="text-sm md:text-base font-medium break-all text-neutral-200 group-hover:text-white">iamprem.kumarp@gmail.com</div> 
             </div>
           </div>

           {/* Tech Stack */}
           <div className="relative group sm:col-span-2 overflow-hidden p-8 rounded-3xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 backdrop-blur-xl transition-all duration-500 ease-[0.22,1,0.36,1] hover:scale-[1.02] hover:-translate-y-2 hover:border-emerald-400/40 hover:shadow-[0_0_40px_rgba(16,185,129,0.2)] flex flex-col justify-center">
             <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />
             <div className="relative z-10">
               <div className="text-neutral-500 text-sm font-mono mb-4 uppercase tracking-widest group-hover:text-emerald-400 transition-colors">Core Stack</div>
               <div className="flex flex-wrap gap-3">
                 {["React", "Next.js", "FastAPI", "Python", "Tailwind"].map(t => (
                   <span key={t} className="px-4 py-1.5 rounded-full text-sm font-medium bg-white/5 border border-white/10 text-neutral-300 group-hover:border-emerald-400/30 group-hover:bg-emerald-400/10 group-hover:text-emerald-300 transition-all duration-500">{t}</span>
                 ))}
               </div>
             </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
}
