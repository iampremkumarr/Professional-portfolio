'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';

const certs = [
  {
    name: "AWS Solution Architect (Virtual Experience)",
    issuer: "AWS",
    date: "2025",
    link: "https://drive.google.com/file/d/1mVDwnp3Jj7AhNlKvF910m6mWXc5Q9TA_/view?usp=sharing"
  },
  {
    name: "Deloitte Data Analytics (Virtual Experience)",
    issuer: "Deloitte",
    date: "2025",
    link: "https://drive.google.com/file/d/1VFyoctRLZQt8mpHK-hL8fOSdF0cPGkG3/view?usp=sharing"
  },
  {
    name: "Software Engineer Intern",
    issuer: "HackerRank",
    date: "2025",
    link: "https://www.hackerrank.com/certificates/912aeddc86a7"
  },
  {
    name: "Fundamentals of AI Badge",
    issuer: "Microsoft",
    date: "2024",
    link: "https://learn.microsoft.com/api/achievements/share/en-us/PREMKUMAR-9018/UFPTFM73?sharingId=5CDA88EEDB1FE6A4"
  },
  {
    name: "Google Data Science Foundations",
    issuer: "Coursera",
    date: "2024",
    link: "https://coursera.org/share/f1c8b488823374630414f9c7d3ad6d9b"
  },
  {
    name: "SQL Basic",
    issuer: "HackerRank",
    date: "2023",
    link: "https://www.hackerrank.com/certificates/0ba3779a7a1f"
  },
  {
    name: "Data Science Bootcamp",
    issuer: "Udemy",
    date: "2023",
    link: "https://drive.google.com/file/d/1m_5oeyw74avp4Mywv-63h_b1cKHUd_3M/view?usp=sharing"
  }
];

export default function Certifications() {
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
            Verified <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-[0_0_30px_rgba(168,85,247,0.4)]">Skills.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((cert, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden p-8 rounded-3xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 backdrop-blur-xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 hover:border-blue-400/40 hover:shadow-[0_0_50px_rgba(59,130,246,0.25)] flex flex-col justify-between h-full"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/20 to-emerald-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />
              
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  <svg className="w-10 h-10 mb-6 text-neutral-600 group-hover:text-blue-400 group-hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.8)] transition-all duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                  <h3 className="text-2xl font-bold tracking-tight mb-3 text-neutral-200 group-hover:text-blue-200 transition-colors duration-500 leading-snug">{cert.name}</h3>
                  <span className="text-xs font-mono tracking-widest text-neutral-500 block border-t border-white/10 pt-4 group-hover:border-blue-400/30 transition-colors duration-500">
                    {cert.issuer} • {cert.date}
                  </span>
                </div>

                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex items-center gap-2 text-blue-400 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 duration-300 hover:text-blue-300"
                >
                  View Certificate
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
