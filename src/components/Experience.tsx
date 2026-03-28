'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const experiences = [
  {
    role: "Full Stack Dev Intern",  
    company: "Vividhra",
    duration: "Nov 2024 - Dec 2024",
    description: "Developed and maintained full-stack web applications, integrating robust RESTful APIs with scalable database solutions.",
  },
  {
    role: "App Dev Intern",
    company: "Infomaps",
    duration: "May 2024 - July 2024",
    description: "Engineered cross-platform mobile solutions focusing on seamless user experiences, geolocation tracking, and offline data sync.",
  },
  {
    role: "Data Science Intern",
    company: "Postulate Info Tech",
    duration: "July 2023 - Aug 2023",
    description: "Designed predictive models and data visualization pipelines to extract actionable insights from large-scale structured datasets.",
  }
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"]
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={containerRef} className="relative z-10 w-full bg-transparent text-white px-8 py-32 md:px-24 min-h-screen flex flex-col justify-center">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
           className="mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
            Where I&apos;ve <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-[0_0_30px_rgba(168,85,247,0.4)]">Been.</span>
          </h2>
        </motion.div>
        
        <div className="relative">
          {/* Animated Timeline Line */}
          <div className="absolute left-[15px] md:left-8 top-0 bottom-0 w-[2px] bg-white/5">
            <motion.div 
              className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-blue-400 to-purple-500 origin-top"
              style={{ scaleY: pathLength }}
            />
          </div>

          <div className="flex flex-col gap-16 md:gap-24">
            {experiences.map((exp, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-12 md:pl-24 group"
              >
                {/* Timeline Dot */}
                <div className="absolute left-[11px] md:left-[27px] top-6 w-[10px] h-[10px] rounded-full bg-[#050505] border-2 border-white/20 group-hover:border-pink-400 group-hover:shadow-[0_0_15px_rgba(236,72,153,0.5)] transition-all duration-500 z-10" />
                
                <div className="relative overflow-hidden p-8 md:p-10 rounded-3xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 backdrop-blur-xl transition-all duration-500 ease-[0.22,1,0.36,1] hover:scale-[1.02] hover:-translate-y-2 hover:border-blue-400/40 hover:shadow-[0_0_40px_rgba(59,130,246,0.2)]">
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />
                  
                  <div className="relative z-10">
                    <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6 mb-4">
                      <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white group-hover:text-blue-200 transition-colors duration-500">{exp.role}</h3>
                      <span className="text-neutral-500 font-mono text-sm tracking-widest uppercase bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-pink-400 transition-all duration-500">{exp.duration}</span>
                    </div>
                    
                    <h4 className="text-xl md:text-2xl font-semibold text-neutral-400 mb-6 group-hover:text-purple-300 transition-colors duration-500">{exp.company}</h4>
                    
                    <p className="text-neutral-400 text-base md:text-lg leading-relaxed max-w-2xl group-hover:text-neutral-200 transition-colors duration-500">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
