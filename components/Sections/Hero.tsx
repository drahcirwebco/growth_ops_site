
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const [headlineIndex, setHeadlineIndex] = useState<number | null>(null);

  const headlines = [
    {
      id: 'A',
      content: (
        <>
          Sua empresa tem processos de <span className="text-green-500 italic">R$ 1M</span> rodando em planilhas de <span className="text-slate-700">R$ 0?</span>
        </>
      )
    },
    {
      id: 'B',
      content: (
        <>
          Escalar o <span className="text-green-500 italic">caos técnico</span> é o erro mais caro da sua operação atual.
        </>
      )
    },
    {
      id: 'C',
      content: (
        <>
          A maior trava do seu crescimento <span className="text-green-500 italic">não é vendas</span>. É a sua ineficiência técnica.
        </>
      )
    }
  ];

  useEffect(() => {
    const savedVersion = sessionStorage.getItem('growth_ops_hero_version');
    if (savedVersion !== null) {
      setHeadlineIndex(parseInt(savedVersion));
    } else {
      const randomIndex = Math.floor(Math.random() * headlines.length);
      sessionStorage.setItem('growth_ops_hero_version', randomIndex.toString());
      setHeadlineIndex(randomIndex);
    }
  }, []);

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 md:px-6 pt-20 pb-10 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="max-w-5xl z-10 w-full"
      >
        {/* n8n Expert Partner Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="inline-flex items-center gap-3 md:gap-6 px-4 md:px-8 py-3 md:py-4 rounded-full border border-green-500/40 bg-green-500/10 mb-8 md:mb-12 backdrop-blur-xl group cursor-help relative overflow-hidden shadow-[0_0_40px_rgba(34,197,94,0.15)] mx-auto"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-green-500/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
          
          <div className="w-10 h-10 md:w-14 md:h-14 flex items-center justify-center relative shrink-0">
            <div className="absolute inset-0 bg-orange-500/20 blur-xl rounded-full animate-pulse"></div>
            <img 
              src="https://cdn.simpleicons.org/n8n/ff6c37" 
              alt="n8n logo" 
              className="w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(255,108,55,0.7)] transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12"
            />
          </div>
          
          <div className="flex flex-col items-start leading-none border-l border-white/10 pl-4 md:pl-6">
            <span className="mono text-[8px] md:text-[11px] text-green-500 font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-1">Official n8n Partner</span>
            <span className="text-sm md:text-lg font-black text-white uppercase tracking-tighter">Certified Expert Gold</span>
          </div>

          <div className="hidden xs:block ml-2 w-2 h-2 md:w-3 md:h-3 bg-green-500 rounded-full animate-ping shadow-[0_0_15px_#22c55e]"></div>
        </motion.div>

        <span className="mono text-green-500 tracking-[0.3em] md:tracking-[0.4em] text-[10px] md:text-xs font-black mb-4 md:mb-6 block uppercase animate-pulse">
          // EFFICIENT_OPERATIONS_SYSTEM_V.2024
        </span>
        
        <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-[100px] font-black tracking-tighter leading-[1.1] md:leading-[0.85] mb-8 md:mb-10 min-h-[3.5em] sm:min-h-[2.6em] md:min-h-[2.2em] flex items-center justify-center px-2">
          {headlineIndex !== null ? (
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {headlines[headlineIndex].content}
            </motion.span>
          ) : (
            <span className="opacity-0">Loading...</span>
          )}
        </h1>
        
        <p className="text-lg md:text-2xl lg:text-3xl text-slate-400 max-w-4xl mx-auto mb-12 md:mb-16 leading-tight font-medium tracking-tight px-4">
          Transformamos o <span className="text-white">caos operacional</span> em infraestrutura de elite. Desenvolvimento sob medida, <span className="text-green-500">Agentes de IA</span> e automação n8n de escala industrial.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-8 px-4">
          <button className="w-full sm:w-auto px-8 md:px-12 py-5 md:py-6 bg-green-500 text-slate-950 font-black uppercase tracking-widest text-sm md:text-lg hover:bg-white transition-all shadow-[0_0_60px_rgba(34,197,94,0.4)] hover:shadow-[0_0_80px_rgba(34,197,94,0.6)] group relative overflow-hidden">
            <span className="relative z-10">Quero parar de perder dinheiro</span>
            <motion.div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-500"></motion.div>
          </button>
          
          <a href="#solutions" className="text-slate-500 font-black uppercase tracking-widest text-xs md:text-sm hover:text-white transition-all flex items-center gap-3 group">
            Ver soluções
            <motion.span 
              animate={{ y: [0, 8, 0] }} 
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-green-500 text-lg md:text-xl group-hover:scale-125 transition-transform"
            >
              ↓
            </motion.span>
          </a>
        </div>
      </motion.div>

      <div className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-4">
        <div className="w-[1px] h-24 bg-gradient-to-b from-transparent via-green-500 to-transparent"></div>
        <span className="mono text-[10px] text-green-500/40 uppercase tracking-[0.5em] animate-pulse">SYSTEM_IDLE</span>
      </div>
    </div>
  );
};

export default Hero;
