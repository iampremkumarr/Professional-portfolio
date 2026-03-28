'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Python", "JavaScript", "TypeScript", "C", "C++", "Java"]
  },
  {
    title: "Web & App Development",
    skills: ["React", "Next.js", "React Native", "Node.js", "FastAPI", "Tailwind CSS", "HTML/CSS"]
  },
  {
    title: "Data Science & AI",
    skills: ["Pandas", "NumPy", "Scikit-Learn", "TensorFlow", "Keras", "LangChain", "LLMs"]
  },
  {
    title: "Core Skills",
    skills: ["Data Structures", "Algorithms", "Object-Oriented Programming (OOP)", "Database Management System (DBMS)"]
  },
  {
    title: "Soft Skills",
    skills: ["Problem Solving", "Team Leadership", "Effective Communication"]
  }
];

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={containerRef} className="relative z-10 w-full bg-transparent text-white py-32 md:py-48 px-8 md:px-24 flex items-center min-h-screen">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
           className="mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-[0_0_30px_rgba(168,85,247,0.4)]">Armory.</span>
          </h2>
        </motion.div>

        <motion.div style={{ y: y1 }} className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 max-w-6xl mx-auto">
          {skillCategories.map((cat, i) => (
            <motion.div 
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden p-8 rounded-3xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 backdrop-blur-xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 hover:border-blue-400/40 hover:shadow-[0_0_40px_rgba(59,130,246,0.2)]"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/20 to-emerald-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-6 text-white group-hover:text-emerald-300 transition-colors duration-500">{cat.title}</h3>
                <div className="flex flex-wrap gap-3">
                  {cat.skills.map((skill) => (
                    <motion.span 
                      key={skill}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="relative z-10 px-4 py-2 rounded-full text-sm md:text-base font-medium bg-gradient-to-r from-blue-500/20 to-emerald-400/20 border border-white/10 text-neutral-200 hover:text-white hover:border-emerald-400/50 hover:from-blue-500/30 hover:to-emerald-400/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(16,185,129,0.3)] cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
