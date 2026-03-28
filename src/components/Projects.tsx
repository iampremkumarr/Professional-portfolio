'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const projects = [
  {
    title: "Linksy – URL Shortener",
    year: "Feb 2026 – Mar 2026",
    role: "Fullstack Developer",
    description:
      "Developed a high-performance URL shortener with scalable backend architecture, optimized routing, and efficient database handling for fast redirection.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=1600"
  },
  {
    title: "CodyGrow – DS Automation Platform",
    year: "Jan 2025 – Oct 2025",
    role: "Backend Engineer / System Architect",
    description:
      "Built a FastAPI backend enabling LLM-driven dynamic ML workflow generation using LangChain and Gemini 1.5 Pro. Designed a scalable architecture with secure code execution, AWS integration, and automated pipelines for dataset processing, model training, and evaluation.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1600"
  },
  {
    title: "Thaimai – Mother Tracking App",
    year: "May 2024 – Jul 2024",
    role: "Mobile Developer",
    description:
      "Developed healthcare-focused features using React Native and Firebase for maternal health tracking. Implemented offline-first architecture for rural accessibility and improved user engagement through intuitive UX.",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=1600"
  },
  {
    title: "Bitcoin Price Prediction",
    year: "Jul 2023 – Aug 2023",
    role: "Machine Learning Engineer",
    description:
      "Built a time-series prediction model using gradient boosting techniques to forecast Bitcoin prices from historical data.",
    tech: ["Python", "XGBoost", "Pandas"],
    image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&q=80&w=1600"
  }
  
];

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 w-full bg-transparent text-white py-32 px-8 md:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-20">
            Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-[0_0_30px_rgba(168,85,247,0.4)]">Work.</span>
          </h2>
        </motion.div>

        <div className="flex flex-col gap-12 md:gap-20">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 lg:hover:-translate-y-4 hover:border-blue-400/40 hover:shadow-[0_0_40px_rgba(59,130,246,0.2)] flex flex-col md:flex-row h-auto md:h-[450px]"
            >
              {/* Internal Hover Glow */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20" />

              {/* Text Container */}
              <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center relative z-30">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-neutral-400 font-mono text-sm tracking-widest uppercase">{project.year}</span>
                  <div className="h-[1px] flex-1 bg-white/10" />
                </div>
                
                <h3 className="text-3xl md:text-5xl font-black tracking-tight mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-400 transition-all duration-300">
                  {project.title}
                </h3>
                
                <div className="text-blue-400/80 font-semibold mb-6 tracking-wide group-hover:text-purple-400/80 transition-colors duration-300">{project.role}</div>
                
                <p className="text-lg text-neutral-400 leading-relaxed mb-8 group-hover:text-neutral-200 transition-colors duration-300">
                  {project.description}
                </p>

                <div className="mt-auto relative z-30">
                  <div className="flex flex-wrap gap-2">
                    {(project.tech || []).map((t) => (
                      <span key={t} className="px-3 py-1 text-xs md:text-sm font-medium rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.15)] group-hover:border-blue-400/50 transition-colors duration-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Image Container */}
              <div className="w-full md:w-1/2 h-[300px] md:h-full relative overflow-hidden bg-[#0A0A0A]">
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10 pointer-events-none" />
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-110 transition-transform duration-[1500ms] ease-[0.22,1,0.36,1]" 
                />
              </div>
              

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
