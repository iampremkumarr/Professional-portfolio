'use client';

import { useTransform, motion, MotionValue, useSpring } from 'framer-motion';

export default function Overlay({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const smoothProgress = useSpring(scrollProgress, {
    stiffness: 50,
    damping: 20,
    mass: 0.5
  });

  // Section 1: Cinematic hold
  const opacity1 = useTransform(smoothProgress, [0, 0.15, 0.3, 0.4], [1, 1, 0.8, 0]);
  const y1 = useTransform(smoothProgress, [0, 0.15, 0.3, 0.4], [0, 0, -30, -80]);

  // Section 2: Smooth crossfade
  const opacity2 = useTransform(smoothProgress, [0.3, 0.4, 0.55, 0.7], [0, 1, 1, 0]);
  const y2 = useTransform(smoothProgress, [0.3, 0.4, 0.55, 0.7], [50, 0, 0, -50]);

  // Section 3: Finale
  const opacity3 = useTransform(smoothProgress, [0.65, 0.75, 1], [0, 1, 1]);
  const y3 = useTransform(smoothProgress, [0.65, 0.75, 1], [50, 0, 0]);

  return (
    <div className="absolute inset-0 z-50 pointer-events-none">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center px-8 md:px-24 text-white">
        
        {/* Section 1 */}
        <motion.div 
          style={{ opacity: opacity1, y: y1 }}
          className="absolute inset-0 flex items-center justify-center p-8 text-center"
        >
          <div className="w-full">
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-4 drop-shadow-2xl">
              PREM KUMAR P <br />
              <span className="text-neutral-400">SOFTWARE ENGINEER.</span>
            </h1>
          </div>
        </motion.div>

        {/* Section 2 */}
        <motion.div 
          style={{ opacity: opacity2, y: y2 }}
          className="absolute inset-0 flex items-center justify-start p-8 md:p-24"
        >
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight drop-shadow-2xl">
              I build digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 drop-shadow-[0_0_30px_rgba(59,130,246,0.5)]">experiences</span>.
            </h2>
            <p className="mt-6 text-xl text-neutral-300 drop-shadow-lg">
              Transforming complex engineering challenges into seamless, award-winning user interfaces.
            </p>
          </div>
        </motion.div>

        {/* Section 3 Epic Finale */}
        <motion.div 
          style={{ opacity: opacity3, y: y3 }}
          className="absolute inset-0 flex items-center justify-center p-8 md:p-24 text-center"
        >
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight drop-shadow-2xl">
              Bridging <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]">design</span> and engineering.
            </h2>
            <p className="mt-6 text-xl md:text-2xl text-neutral-300 drop-shadow-lg">
              Merging aesthetics with high-performance architectures to create the web of tomorrow.
            </p>
          </div>
        </motion.div>
        
      </div>
    </div>
  );
}
