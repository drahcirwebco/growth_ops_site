
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'Quem Somos', id: 'about' },
    { label: 'Soluções', id: 'solutions' },
    { label: 'Cases', id: 'cases' },
    { label: 'Stack', id: 'stack' },
    { label: 'ROI', id: 'roi' }
  ];

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer shrink-0">
          <div className="w-8 h-8 rounded-full border-2 border-green-500 flex items-center justify-center group-hover:shadow-[0_0_15px_rgba(34,197,94,0.8)] transition-all">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          </div>
          <span className="text-lg md:text-xl font-black tracking-tighter uppercase italic">
            Growth <span className="text-green-500">Ops</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {menuItems.map((item) => (
            <a 
              key={item.id} 
              href={`#${item.id}`}
              className="text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-green-500 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block px-6 py-2.5 bg-transparent border border-green-500 text-green-500 font-bold uppercase tracking-widest text-[10px] md:text-xs rounded-none hover:bg-green-500 hover:text-slate-950 transition-all shadow-[0_0_15px_rgba(34,197,94,0.2)] hover:shadow-[0_0_20px_rgba(34,197,94,0.5)]">
            Diagnóstico Inicial
          </button>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 z-50"
          >
            <motion.span 
              animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              className="w-6 h-0.5 bg-green-500 block"
            ></motion.span>
            <motion.span 
              animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-6 h-0.5 bg-green-500 block"
            ></motion.span>
            <motion.span 
              animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              className="w-6 h-0.5 bg-green-500 block"
            ></motion.span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-slate-950 z-40 flex flex-col items-center justify-center lg:hidden"
          >
            <div className="flex flex-col items-center gap-8">
              {menuItems.map((item) => (
                <a 
                  key={item.id} 
                  href={`#${item.id}`}
                  onClick={() => setIsOpen(false)}
                  className="text-3xl font-black uppercase tracking-tighter text-white hover:text-green-500 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <button className="mt-8 px-10 py-4 bg-green-500 text-slate-950 font-black uppercase tracking-widest text-sm">
                Diagnóstico Inicial
              </button>
            </div>
            
            <div className="absolute bottom-10 mono text-[10px] text-slate-700 tracking-[0.5em]">
              GROWTH_OPS // MOBILE_CORE
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
