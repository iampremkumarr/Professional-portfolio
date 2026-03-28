'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';

const educationData = [
  {
    degree: "Bachelor of Engineering in Computer Science (Data Science)",
    institution: "Sathyabama Institute of Science and Technology",
    score: "CGPA: 8.36",
    duration: "2023 - 2027"
  },
  {
    degree: "Higher Secondary Education (CS-Maths)",
    institution: "Sri Krish International School",
    score: "Percentage: 82.8%",
    duration: "2021 - 2023"
  },
  {
    degree: "Secondary Education",
    institution: "SRDF Vivekananda Vidyalaya",
    score: "Percentage: 80.2%",
    duration: "2020 - 2021"
  }
];

export default function Education() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={containerRef} className="relative z-10 w-full bg-transparent text-white px-8 py-32 md:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
           className="mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
            Academic <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-[0_0_30px_rgba(168,85,247,0.4)]">Journey.</span>
          </h2>
        </motion.div>
        
        <div className="flex flex-col gap-8">
          {educationData.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 backdrop-blur-xl p-8 md:p-12 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 hover:border-purple-400/40 hover:shadow-[0_0_40px_rgba(168,85,247,0.2)] flex flex-col md:flex-row justify-between md:items-center gap-6"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />
              
              <div className="flex-1 relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white group-hover:text-purple-200 transition-colors duration-500 mb-3">{item.degree}</h3>
                <div className="text-lg md:text-xl text-neutral-400 font-medium group-hover:text-neutral-300 transition-colors duration-500">{item.institution}</div>
              </div>
              
              <div className="flex flex-col md:items-end gap-2 relative z-10 shrink-0">
                <div className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.3)]">{item.score}</div>
                <div className="text-sm font-mono tracking-widest uppercase text-neutral-500 group-hover:text-blue-300 transition-colors duration-500">{item.duration}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
