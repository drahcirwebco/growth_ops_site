
import React from 'react';
import { motion } from 'framer-motion';

const Handshake: React.FC = () => {
  return (
    <section className="relative w-full py-40 overflow-hidden bg-[#020617]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Background Radial Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-green-500/10 blur-[120px] rounded-full -z-10"></div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-10"
        >
          <span className="mono text-[10px] md:text-xs text-green-500 uppercase tracking-[0.4em] font-black italic mb-6 block">
            TRUST_ESTABLISHED // PARTNERSHIP_FOUNDED
          </span>
          <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] mb-20">
            A Engenharia que <br className="hidden md:block" />
            <span className="text-green-500 italic">Fecha o Negócio.</span>
          </h2>
        </motion.div>

        {/* The Handshake Visualization */}
        <div className="relative h-[400px] md:h-[500px] w-full flex items-center justify-center">
          
          {/* Central Burst Effect upon contact */}
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1.5, opacity: 0.6 }}
            transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
            className="absolute w-40 h-40 bg-green-500 rounded-full blur-[60px] z-10"
          />

          {/* Left Hand - Silhouettes with circuit lines */}
          <motion.div
            initial={{ x: -300, opacity: 0, rotate: -15 }}
            whileInView={{ x: 0, opacity: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: "circOut" }}
            className="absolute left-[5%] md:left-[15%] flex items-center"
          >
            <div className="relative">
              <svg width="400" height="300" viewBox="0 0 400 300" className="drop-shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                {/* Simplified Hand Shape */}
                <path 
                  d="M0 150 C 50 150, 150 100, 250 120 L 280 150 L 250 180 C 150 200, 50 150, 0 150" 
                  fill="none" 
                  stroke="#22c55e" 
                  strokeWidth="2" 
                  strokeDasharray="10 5"
                />
                <circle cx="280" cy="150" r="4" fill="#22c55e" />
                <path d="M50 130 L 150 130" stroke="#22c55e" strokeWidth="1" opacity="0.3" />
                <path d="M40 170 L 140 170" stroke="#22c55e" strokeWidth="1" opacity="0.3" />
              </svg>
              {/* Circuit pulse */}
              <motion.div 
                animate={{ x: [0, 200], opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute top-[148px] left-10 w-4 h-[1px] bg-green-500 shadow-[0_0_8px_#22c55e]"
              />
            </div>
            <div className="hidden lg:block ml-10 text-left">
              <p className="mono text-[9px] text-green-500 uppercase tracking-widest font-black">Growth_Ops_System</p>
              <div className="h-[1px] w-20 bg-green-500/20 mt-1"></div>
            </div>
          </motion.div>

          {/* Right Hand */}
          <motion.div
            initial={{ x: 300, opacity: 0, rotate: 15 }}
            whileInView={{ x: 0, opacity: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: "circOut" }}
            className="absolute right-[5%] md:right-[15%] flex items-center flex-row-reverse"
          >
            <div className="relative">
              <svg width="400" height="300" viewBox="0 0 400 300" className="drop-shadow-[0_0_20px_rgba(34,197,94,0.3)] scale-x-[-1]">
                <path 
                  d="M0 150 C 50 150, 150 100, 250 120 L 280 150 L 250 180 C 150 200, 50 150, 0 150" 
                  fill="none" 
                  stroke="#22c55e" 
                  strokeWidth="2" 
                  strokeDasharray="10 5"
                />
                <circle cx="280" cy="150" r="4" fill="#22c55e" />
              </svg>
            </div>
            <div className="hidden lg:block mr-10 text-right">
              <p className="mono text-[9px] text-slate-500 uppercase tracking-widest font-black">Seu_Negócio_Escalável</p>
              <div className="h-[1px] w-20 bg-slate-800 mt-1 ml-auto"></div>
            </div>
          </motion.div>

          {/* Central Connecting Node */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="z-20 w-16 h-16 bg-slate-950 border-2 border-green-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(34,197,94,0.6)]"
          >
            <div className="w-8 h-8 bg-green-500 rounded-full animate-ping opacity-20"></div>
            <div className="absolute w-3 h-3 bg-green-500 rounded-full shadow-[0_0_10px_#22c55e]"></div>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-xl md:text-3xl text-slate-400 font-medium italic mt-20"
        >
          "Nós não operamos como um fornecedor externo. <br />
          Nós operamos como o seu <span className="text-white font-bold">CTO em Squad.</span>"
        </motion.p>
      </div>
    </section>
  );
};

export default Handshake;
