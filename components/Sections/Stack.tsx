
import React from 'react';
import { motion } from 'framer-motion';

const tech = [
  { name: "AWS", category: "Infra", icon: "amazonaws", color: "ff9900" },
  { name: "Terraform", category: "Infra", icon: "terraform", color: "844fba" },
  { name: "Docker", category: "Infra", icon: "docker", color: "2496ed" },
  { name: "n8n", category: "Automation", icon: "n8n", color: "ff6c37" },
  { name: "Node.js", category: "Dev", icon: "nodedotjs", color: "339933" },
  { name: "TypeScript", category: "Lang", icon: "typescript", color: "3178c6" },
  { name: "JavaScript", category: "Lang", icon: "javascript", color: "f7df1e" },
  { name: "C#", category: "Lang", icon: "csharp", color: "512bd4" },
  { name: "React", category: "Dev", icon: "react", color: "61dafb" },
  { name: "Python", category: "Dev/AI", icon: "python", color: "3776ab" },
  { name: "Azure DevOps", category: "Mgmt", icon: "azuredevops", color: "0078d7" },
  { name: "Supabase", category: "Dev", icon: "supabase", color: "3ecf8e" },
];

const Stack: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-6xl font-black mb-4">Nossa <span className="text-green-500 italic">Artilharia</span> Técnica.</h2>
        <p className="text-slate-500 mono text-xs uppercase tracking-[0.3em] mb-16">Stack de alta performance para escala industrial</p>
      </motion.div>
      
      <div className="relative">
        {/* Connection lines visual background - Decorative Constellation */}
        <div className="absolute inset-0 flex items-center justify-center -z-10 opacity-10">
          <div className="w-[1000px] h-[500px] border-[1px] border-dashed border-green-500/30 rounded-full animate-[spin_60s_linear_infinite]"></div>
          <div className="absolute w-[700px] h-[350px] border-[1px] border-dashed border-green-500/20 rounded-full animate-[spin_40s_linear_infinite_reverse]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-500/5 to-transparent"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 relative z-10">
          {tech.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05, 
                backgroundColor: "rgba(15, 23, 42, 0.9)",
                borderColor: `rgba(34, 197, 94, 0.5)`
              }}
              className="relative flex flex-col items-center justify-center bg-slate-900/40 border border-white/5 p-6 rounded-2xl backdrop-blur-sm group cursor-pointer transition-all duration-300"
            >
              {/* Glow Effect on Hover */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 rounded-2xl"
                style={{ backgroundColor: `#${t.color}` }}
              ></div>
              
              <div className="relative z-10 w-12 h-12 mb-4 flex items-center justify-center">
                <img 
                  src={`https://cdn.simpleicons.org/${t.icon}/${t.color}`} 
                  alt={`${t.name} logo`}
                  className="w-full h-full object-contain filter group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all duration-300"
                  onLoad={(e) => {
                    // Check if it's broken despite triggering onLoad
                    if ((e.target as HTMLImageElement).naturalWidth === 0) {
                       (e.target as HTMLImageElement).src = `https://skillicons.dev/icons?i=${t.name === 'AWS' ? 'aws' : t.name === 'C#' ? 'cs' : t.name === 'Azure DevOps' ? 'azure' : t.icon}`;
                    }
                  }}
                  onError={(e) => {
                    // Specific fallback for common broken logos
                    const target = e.target as HTMLImageElement;
                    if (t.name === 'AWS') target.src = 'https://skillicons.dev/icons?i=aws';
                    else if (t.name === 'C#') target.src = 'https://skillicons.dev/icons?i=cs';
                    else if (t.name === 'Azure DevOps') target.src = 'https://skillicons.dev/icons?i=azure';
                    else target.src = `https://skillicons.dev/icons?i=${t.icon.replace('dotjs', '')}`;
                  }}
                />
              </div>

              <h4 className="relative z-10 text-sm font-bold text-slate-200 mb-1 group-hover:text-white">{t.name}</h4>
              <p className="relative z-10 mono text-[8px] text-green-500/70 uppercase tracking-widest">{t.category}</p>
              
              {/* Scanline effect on hover */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-10 overflow-hidden rounded-2xl">
                <div className="w-full h-1 bg-white animate-[scan_2s_linear_infinite]"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1 }}
        viewport={{ once: true }}
        className="mt-24 p-8 border-t border-white/5 inline-block"
      >
        <p className="mono text-xs text-slate-400 max-w-2xl mx-auto leading-relaxed italic">
          <span className="text-green-500 font-black mr-2">// SYSTEM_MSG:</span> 
          Operamos agnósticos a tecnologia. O squad seleciona a artilharia baseada na 
          <span className="text-white"> complexidade do gargalo </span> 
          e no <span className="text-white"> custo de manutenção </span> a longo prazo.
        </p>
      </motion.div>

      <style>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(400%); }
        }
      `}</style>
    </div>
  );
};

export default Stack;
