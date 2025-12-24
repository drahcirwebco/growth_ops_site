
import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Hero from './components/Sections/Hero';
import About from './components/Sections/About';
import Solutions from './components/Sections/Solutions';
import Cases from './components/Sections/Cases';
import Stack from './components/Sections/Stack';
import ROI from './components/Sections/ROI';
import BackgroundScene from './components/Three/BackgroundScene';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!isLoaded) {
    return (
      <div className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center z-50">
        <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mb-4 shadow-[0_0_15px_rgba(34,197,94,0.5)]"></div>
        <p className="mono text-green-500 tracking-widest animate-pulse">BOOTING_CORE_SYSTEM...</p>
      </div>
    );
  }

  return (
    <div className="relative w-full min-h-screen bg-[#020617]">
      {/* 3D Background - Fixed behind content */}
      <div className="fixed inset-0 z-0">
        <Canvas 
          camera={{ position: [0, 0, 15], fov: 45 }}
          dpr={[1, 2]}
        >
          <color attach="background" args={['#020617']} />
          <ambientLight intensity={1.5} />
          <Suspense fallback={null}>
            <BackgroundScene />
          </Suspense>
        </Canvas>
      </div>

      {/* Content Layer - Naturally scrollable */}
      <div className="relative z-10 pointer-events-none">
        <Header />
        
        <main className="w-full">
          <section id="hero" className="min-h-screen flex items-center justify-center pointer-events-auto">
            <Hero />
          </section>
          
          <section id="about" className="min-h-screen flex items-center py-20 pointer-events-auto">
            <About />
          </section>
          
          <section id="solutions" className="min-h-screen py-32 pointer-events-auto">
            <Solutions />
          </section>

          <section id="cases" className="min-h-screen py-32 pointer-events-auto">
            <Cases />
          </section>
          
          <section id="stack" className="min-h-screen py-32 pointer-events-auto">
            <Stack />
          </section>
          
          <section id="roi" className="min-h-screen py-32 pointer-events-auto">
            <ROI />
          </section>
          
          <section id="contact" className="min-h-screen py-32 pointer-events-auto">
            <Footer />
          </section>
        </main>
      </div>
    </div>
  );
}
