'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const textY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const imageY = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section ref={containerRef} className="relative w-full min-h-screen bg-transparent text-white px-8 py-32 md:px-24 flex items-center z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

        {/* Left: Text */}
        <motion.div style={{ y: textY }} className="flex flex-col gap-8 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-[0_0_30px_rgba(168,85,247,0.4)]">Me.</span>
            </h2>
          </motion.div>

          <div className="text-2xl md:text-4xl font-semibold leading-snug tracking-tight text-neutral-300">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              Computer Science engineer specializing in Data Science, focused on building scalable systems, intelligent workflows, and high-performance digital experiences.
            </motion.p>
            <br />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-neutral-500"
            >
              Driven by the intersection of engineering precision and design excellence to deliver impactful, production-ready solutions.
            </motion.p>
          </div>
        </motion.div>

        {/* Right: Image */}
        <div className="relative h-[60vh] lg:h-[80vh] w-full rounded-3xl overflow-hidden group border border-white/5">
          <motion.div
            style={{ y: imageY }}
            className="absolute inset-[-10%] w-[120%] h-[120%]"
          >
            <Image
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1600"
              alt="Abstract representation of engineering and design"
              fill
              unoptimized
              className="object-cover filter grayscale opacity-70 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-1000"
            />
          </motion.div>

          {/* Subtle accent overlay */}
          <div className="absolute inset-0 bg-purple-500/10 mix-blend-overlay opacity-50 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

          {/* Soft mask gradient fades mapping to base #050505 color */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505] opacity-80 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-transparent opacity-80 pointer-events-none" />
          <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl pointer-events-none" />
        </div>

      </div>
    </section>
  );
}
