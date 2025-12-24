
import React from 'react';
import { motion } from 'framer-motion';

const dataPoints = [
  {
    label: "Efficiency Growth",
    value: "40%",
    sub: "Fatura AWS reduzida via Auditoria Cloud",
    suffix: "ROI_POSITIVE",
    glow: "rgba(34, 197, 94, 0.4)"
  },
  {
    label: "Workflow Power",
    value: "1.5M",
    sub: "Execuções mensais em n8n Workflows",
    suffix: "AUTO_SCALE",
    glow: "rgba(255, 108, 55, 0.4)"
  },
  {
    label: "Response Speed",
    value: "0.2s",
    sub: "Latência média em Agentes de IA",
    suffix: "REAL_TIME",
    glow: "rgba(59, 130, 246, 0.4)"
  },
  {
    label: "Process Speed",
    value: "3d",
    sub: "Redução no ciclo de fechamento ERP",
    suffix: "OPS_ELITE",
    glow: "rgba(168, 85, 247, 0.4)"
  }
];

const avatars = [
  { id: 1, src: "https://i.pravatar.cc/150?u=a042581f4e29026704d" },
  { id: 2, src: "https://i.pravatar.cc/150?u=a042581f4e29026704a" },
  { id: 3, src: "https://i.pravatar.cc/150?u=a042581f4e29026704b" },
  { id: 4, src: "https://i.pravatar.cc/150?u=a042581f4e29026704c" }
];

const ROI: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
        <div className="lg:w-1/2 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-block px-3 py-1 rounded-full border border-green-500/30 bg-green-500/5 mb-6">
              <span className="mono text-[10px] text-green-500 uppercase tracking-[0.2em] font-bold">Performance Audit</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black mb-6 md:mb-8 leading-tight tracking-tighter">
              O Custo da Ineficiência é <br/>
              <span className="text-green-500 italic">Maior que o Contrato.</span>
            </h2>
            
            <p className="text-base md:text-xl text-slate-400 mb-8 md:mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Nós não vendemos horas de desenvolvimento. Entregamos <span className="text-white font-bold">equity operacional</span>. Nossas soluções são multiplicadores diretos de lucro líquido.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 items-center lg:items-center justify-center lg:justify-start">
              <div className="flex -space-x-3 sm:-space-x-4">
                {avatars.map((avatar, idx) => (
                  <motion.div
                    key={avatar.id}
                    whileHover={{ scale: 1.1, zIndex: 50 }}
                    className="relative"
                  >
                    <img 
                      src={avatar.src} 
                      className="w-12 h-12 md:w-16 md:h-16 rounded-full border-2 border-slate-950 object-cover relative z-10 grayscale hover:grayscale-0 transition-all" 
                      alt="Team Member" 
                    />
                  </motion.div>
                ))}
              </div>
              <div className="flex flex-col items-center sm:items-start">
                <p className="text-xs md:text-sm font-black text-white uppercase tracking-tighter flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_#22c55e]"></span>
                  Squad de Elite Growth Ops
                </p>
                <p className="mono text-[8px] md:text-[10px] text-slate-500 uppercase mt-1 tracking-widest">Architects // Senior Engineers</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="lg:w-1/2 grid grid-cols-1 xs:grid-cols-2 gap-4 md:gap-6 w-full relative">
          <div className="absolute -inset-10 bg-green-500/5 blur-3xl rounded-full -z-10 opacity-30 hidden md:block"></div>
          
          {dataPoints.map((point, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, type: 'spring', stiffness: 100 }}
              viewport={{ once: true }}
              className="bg-slate-900/60 border border-white/5 p-6 md:p-8 rounded-2xl md:rounded-3xl relative overflow-hidden group backdrop-blur-sm"
            >
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at center, ${point.glow}, transparent)` }}
              ></div>

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4 md:mb-6">
                  <div className="mono text-[7px] md:text-[8px] text-slate-500 tracking-[0.4em] uppercase">{point.suffix}</div>
                  <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-green-500/20 group-hover:bg-green-500 transition-colors"></div>
                </div>

                <div className="text-4xl sm:text-5xl md:text-7xl font-black italic text-white mb-2 md:mb-4 tracking-tighter group-hover:text-green-500 transition-colors flex items-end gap-1">
                  {point.value}
                </div>
                
                <p className="text-xs md:text-sm font-black uppercase tracking-widest text-slate-300 mb-1 md:mb-2">{point.label}</p>
                <p className="mono text-[8px] md:text-[10px] text-slate-500 uppercase leading-relaxed">{point.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ROI;
