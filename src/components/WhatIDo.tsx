'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const services = [
  {
    title: "Web Development",
    description: "Building blazing fast, scalable, and accessible web applications using modern frameworks.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>
    )
  },
  {
    title: "UI/UX Engineering",
    description: "Crafting pixel-perfect, fluid interfaces that bridge the gap between design and engineering.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20.5V20M12 4v.5M4 12h.5M20 12h-.5M5.636 18.364l.354-.354M18.364 5.636l-.354.354M5.636 5.636l.354.354M18.364 18.364l-.354-.354"/><circle cx="12" cy="12" r="4"/></svg>
    )
  },
  {
    title: "Machine Learning Integration",
    description: "Deploying and integrating AI models to create intelligent, data-driven user experiences.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
    )
  },
  {
    title: "Scalable Backend Systems",
    description: "Architecting robust databases and APIs to power complex, high-traffic applications.",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="9" x2="9" y1="21" y2="9"/></svg>
    )
  }
];

const noiseTexture = "url('data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJub2lzZUZpbHRlciI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuNjUiIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgibm9pc2VGaWx0ZXIpIi8+PC9zdmc+')";

function ServiceCard({ service, index }: { service: { title: string, description: string, icon: React.ReactNode }, index: number }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePosition({ x, y });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ 
        opacity: 1, 
        y: 0, 
        transition: { duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] } 
      }}
      viewport={{ once: true, margin: "-50px" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setMousePosition({ x: 0, y: 0 }); }}
      animate={{
        rotateX: isHovered ? mousePosition.y * -20 : 0,
        rotateY: isHovered ? mousePosition.x * 20 : 0,
        scale: isHovered ? 1.02 : 1,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative p-[1px] rounded-3xl overflow-hidden group hover:shadow-[0_0_40px_rgba(59,130,246,0.15)] transition-shadow duration-500"
      style={{ perspective: 1000, transformStyle: "preserve-3d" }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-emerald-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
      <div 
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay z-0 pointer-events-none rounded-3xl"
        style={{ backgroundImage: noiseTexture }}
      />
      
      <div className="relative h-full bg-[#0A0A0A] border border-white/10 rounded-3xl p-8 md:p-10 flex flex-col z-10 transition-colors duration-500 group-hover:bg-white/[0.02] group-hover:border-blue-400/40">
        <div 
          className="text-neutral-400 mb-8 transition-all duration-500 group-hover:-translate-y-1 group-hover:text-blue-400 group-hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]"
          style={{ transform: isHovered ? `translateZ(20px)` : 'translateZ(0px)' }}
        >
          {service.icon}
        </div>
        
        <h3 
          className="text-2xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-400"
          style={{ transform: isHovered ? `translateZ(30px)` : 'translateZ(0px)' }}
        >
          {service.title}
        </h3>
        
        <p 
          className="text-neutral-400 leading-relaxed"
          style={{ transform: isHovered ? `translateZ(10px)` : 'translateZ(0px)' }}
        >
          {service.description}
        </p>

        <div 
          className="absolute -right-10 -bottom-10 w-40 h-40 bg-blue-500/20 blur-[50px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        />
      </div>
    </motion.div>
  );
}

export default function WhatIDo() {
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
            What I <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Do.</span>
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
