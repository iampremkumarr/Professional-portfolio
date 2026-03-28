'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const text = "Versatile Software Engineer with hands-on experience in building full-stack platforms, real-time applications, and data-driven systems. Passionate about bridging the gap between deep analytics and immersive user interfaces to craft solutions that perform exceptionally at scale.";

export default function Summary() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  // Split into words for stagger reveal
  const words = text.split(" ");

  return (
    <section ref={containerRef} className="relative z-10 w-full bg-transparent text-white px-8 py-24 md:py-32 md:px-24 flex items-center min-h-[50vh]">
      <div className="max-w-5xl mx-auto flex items-stretch gap-8 md:gap-12">
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          whileInView={{ height: '100%', opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="w-1.5 md:w-2 shrink-0 rounded-full bg-gradient-to-b from-blue-400 to-purple-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
        />
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-semibold leading-relaxed md:leading-tight tracking-tight py-4">
          {words.map((word, i) => {
            const isHighlighted = ["full-stack", "real-time", "data-driven", "immersive"].includes(word.replace(/[^a-zA-Z-]/g, "").toLowerCase());
            
            return (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.03, ease: [0.22, 1, 0.36, 1] }}
                className={`inline-block mr-[0.25em] mb-2 ${
                  isHighlighted 
                    ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 drop-shadow-[0_0_20px_rgba(59,130,246,0.3)]" 
                    : "text-neutral-300"
                }`}
              >
                {word}
              </motion.span>
            );
          })}
        </h2>
      </div>
    </section>
  );
}
