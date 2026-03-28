'use client';

import { motion, useScroll } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] md:h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-400 drop-shadow-[0_0_10px_rgba(59,130,246,0.5)] transform origin-left z-[150]"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
