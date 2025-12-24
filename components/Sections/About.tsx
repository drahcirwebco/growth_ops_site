
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="z-10 order-2 lg:order-1"
        >
          <div className="inline-block px-3 py-1 rounded-full border border-green-500/30 bg-green-500/5 mb-6">
            <span className="mono text-[10px] text-green-500 uppercase tracking-[0.2em] font-bold">Nossa Filosofia</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-6 md:mb-8 leading-tight tracking-tighter">
            A Trava do Crescimento <br/>
            <span className="text-green-500 italic">não é Vendas.</span>
          </h2>
          
          <div className="space-y-4 md:space-y-6 text-slate-400 text-base md:text-lg leading-relaxed">
            <p>
              Muitas empresas tentam escalar jogando dinheiro em marketing, enquanto sua <strong className="text-white">infraestrutura técnica está sangrando</strong>. 
            </p>
            <p>
              A <span className="text-white font-bold">Growth Ops</span> foi desenhada para CEOs que cansaram de ouvir "não dá pra fazer" ou "o sistema caiu". Nós resolvemos o caos técnico para que o seu crescimento seja previsível.
            </p>
            <div className="pt-4 flex items-center gap-4">
               <div className="w-12 h-[2px] bg-green-500"></div>
               <span className="mono text-xs md:text-sm text-slate-500">Pietro Medeiros, Founder</span>
            </div>
          </div>
        </motion.div>

        {/* Right Content - MacBook Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 50, rotateX: 15 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="perspective-1000 order-1 lg:order-2"
        >
          {/* MacBook Frame */}
          <div className="relative mx-auto w-full max-w-[640px] scale-90 sm:scale-100">
            {/* Screen Part */}
            <div className="relative bg-slate-800 rounded-t-[1.5rem] p-[4px] md:p-[8px] shadow-2xl border-t border-x border-slate-700">
              <div className="bg-slate-950 rounded-lg overflow-hidden h-[240px] sm:h-[300px] md:h-[380px] relative border border-white/5">
                
                {/* SaaS Dashboard Inside Screen */}
                <div className="flex h-full">
                  {/* Sidebar */}
                  <div className="w-10 sm:w-16 border-r border-white/5 bg-slate-900/50 p-2 sm:p-3 space-y-4">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 rounded bg-green-500/20 flex items-center justify-center mx-auto">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-sm"></div>
                    </div>
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-6 h-1.5 sm:w-8 sm:h-2 bg-slate-800 rounded mx-auto"></div>
                    ))}
                  </div>

                  {/* Main Interface Content */}
                  <div className="flex-1 p-4 sm:p-6 relative overflow-hidden">
                    <div className="flex justify-between items-center mb-6 sm:mb-10">
                      <div className="mono text-[8px] sm:text-[10px] text-green-500/50">ENG_OPS_CONSOLE_V4.2</div>
                      <div className="flex gap-1.5">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-red-500/50"></div>
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-yellow-500/50"></div>
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-500/50"></div>
                      </div>
                    </div>

                    <div className="space-y-4 sm:space-y-6 relative z-10">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="space-y-1 sm:space-y-2"
                      >
                        <h3 className="text-slate-500 uppercase tracking-widest text-[8px] sm:text-[10px] font-black">Core Identity //</h3>
                        <p className="text-lg sm:text-2xl md:text-3xl font-black text-white leading-tight">
                          Não somos uma <br/>
                          <span className="text-slate-600 line-through decoration-red-500/50 decoration-2">Fábrica de Software.</span>
                        </p>
                        <p className="text-xl sm:text-3xl md:text-4xl font-black text-green-500 drop-shadow-[0_0_15px_rgba(34,197,94,0.4)]">
                          Somos Engenheiros <br className="hidden sm:block" /> de Negócio.
                        </p>
                      </motion.div>

                      <div className="grid grid-cols-2 gap-2 sm:gap-4 pt-4 sm:pt-6">
                        <div className="p-2 sm:p-3 bg-white/5 border border-white/5 rounded">
                          <p className="text-[6px] sm:text-[8px] text-slate-500 uppercase mb-1">Architecture</p>
                          <div className="h-1 bg-green-500/20 rounded overflow-hidden">
                            <motion.div 
                              className="h-full bg-green-500"
                              initial={{ width: "0%" }}
                              whileInView={{ width: "94%" }}
                              transition={{ duration: 1.5, delay: 0.8 }}
                            />
                          </div>
                        </div>
                        <div className="p-2 sm:p-3 bg-white/5 border border-white/5 rounded">
                          <p className="text-[6px] sm:text-[8px] text-slate-500 uppercase mb-1">Efficiency</p>
                          <div className="h-1 bg-green-500/20 rounded overflow-hidden">
                            <motion.div 
                              className="h-full bg-green-500"
                              initial={{ width: "0%" }}
                              whileInView={{ width: "88%" }}
                              transition={{ duration: 1.5, delay: 1 }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Decorative Background Grid in Screen */}
                    <div className="absolute inset-0 pointer-events-none opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #22c55e 1px, transparent 0)', backgroundSize: '15px 15px sm:20px 20px' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Base/Keyboard Part */}
            <div className="h-[8px] sm:h-[12px] bg-slate-700 rounded-b-[1.5rem] relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 sm:w-24 h-1.5 sm:h-2 bg-slate-800 rounded-b-lg"></div>
            </div>
            {/* Shadow under laptop */}
            <div className="absolute -bottom-6 sm:-bottom-10 left-1/2 -translate-x-1/2 w-[90%] h-6 sm:h-10 bg-black/50 blur-2xl sm:blur-3xl rounded-full"></div>
          </div>
        </motion.div>
      </div>
      
      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </div>
  );
};

export default About;
