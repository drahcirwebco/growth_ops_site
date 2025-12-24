
import React from 'react';
import { motion } from 'framer-motion';

const solutions = [
  {
    title: "Otimização de Cloud & Legado",
    tag: "Ops Focus",
    copy: "Sua conta AWS está sangrando o caixa? Seu ERP antigo trava a inovação? Nós auditamos sua infraestrutura para redução drástica de custos e criamos camadas de modernização via APIs.",
    features: ["Auditoria AWS/Azure", "Migration Strategy", "Legacy Wrappers"],
    color: "from-blue-500/10"
  },
  {
    title: "Automação & Agentes de IA",
    tag: "Growth Focus",
    copy: "Chega de leads perdidos por demora. Implementamos funis de vendas automáticos e Agentes de IA que pré-qualificam clientes 24/7 antes de passar ao humano.",
    features: ["n8n Workflows", "WhatsApp AI Agents", "Lead Distribution"],
    color: "from-green-500/10"
  },
  {
    title: "Internal Product Studio",
    tag: "Build Focus",
    copy: "Desenvolvimento de ferramentas internas sob medida. Dashboards executivos que cruzam ERP com CRM ou apps para força de vendas em campo. 100% integrado.",
    features: ["Custom Dashboards", "Field Sales Apps", "BI Integration"],
    color: "from-purple-500/10"
  }
];

const Solutions: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <div className="text-center mb-12 md:mb-20">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-4 md:mb-6">Nossas <span className="text-green-500">Soluções</span></h2>
        <p className="text-slate-400 max-w-2xl mx-auto italic uppercase tracking-widest text-[10px] md:text-sm px-4">
          Infraestrutura robusta para escala agressiva
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {solutions.map((sol, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className={`relative group bg-slate-900/20 border border-white/5 p-6 md:p-8 rounded-2xl overflow-hidden backdrop-blur-[2px] h-full flex flex-col`}
          >
            {/* Background Glow */}
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${sol.color} blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity`}></div>
            
            <div className="relative z-10 flex flex-col h-full">
              <span className="mono text-[8px] md:text-[10px] text-green-500 border border-green-500/30 px-2 py-1 rounded mb-4 md:mb-6 inline-block uppercase tracking-widest self-start">
                {sol.tag}
              </span>
              
              <h3 className="text-xl md:text-2xl font-black mb-3 md:mb-4 group-hover:text-green-500 transition-colors">
                {sol.title}
              </h3>
              
              <p className="text-slate-400 text-sm leading-relaxed mb-6 md:mb-8 flex-grow">
                {sol.copy}
              </p>

              <ul className="space-y-2 md:space-y-3 mt-auto">
                {sol.features.map((f, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-[10px] md:text-xs font-bold text-slate-500 group-hover:text-slate-300">
                    <div className="w-1 md:w-1.5 h-1 md:h-1.5 bg-green-500 rounded-full"></div>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Corner Accent */}
            <div className="absolute bottom-0 right-0 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center opacity-10 group-hover:opacity-100 transition-opacity">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="7 7 17 7 17 17"></polyline><line x1="7" y1="17" x2="17" y2="7"></line></svg>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Solutions;
