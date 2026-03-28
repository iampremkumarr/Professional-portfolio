import HeroSection from '@/components/HeroSection';
import Intro from '@/components/Intro';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Education from '@/components/Education';
import Certifications from '@/components/Certifications';
import Activities from '@/components/Activities';
import CTA from '@/components/CTA';
import NoiseOverlay from '@/components/NoiseOverlay';
import ScrollProgress from '@/components/ScrollProgress';
import About from '@/components/About';
import GlobalBackground from '@/components/GlobalBackground';

export default function Home() {
  return (
    <main className="bg-[#050505] min-h-screen selection:bg-blue-500/30 text-white">
      <ScrollProgress />
      <NoiseOverlay />
      
      {/* 0. Scrollytelling Hero */}
      <HeroSection />
      
      <GlobalBackground>
        {/* The Story / Resume flow */}
        <Intro />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Certifications />
        <Activities />
        
        <CTA />
      </GlobalBackground>
    </main>
  );
}
