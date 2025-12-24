
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const caseCategories = [
  { id: 'saas', label: 'Sistemas Internos' },
  { id: 'automation', label: 'Fluxos de Automação' },
  { id: 'cloud', label: 'Eficiência de Nuvem' }
];

const casesData = {
  saas: [
    {
      title: 'Portal de Gestão DRE',
      metric: '15 dias -> 2 horas',
      description: 'Fechamento financeiro automatizado com consolidação de múltiplas holdings em tempo real.',
      screens: [
        { name: 'Projeção de Lucratividade', layout: 'projection_chart', theme: 'dark' },
        { name: 'Detalhamento de Caixa', layout: 'data_grid', theme: 'light' },
        { name: 'Visão Consolidada', layout: 'financial_dashboard', theme: 'dark' }
      ],
      details: ['Integração ERP Protheus/SAP', 'Cálculo de Impostos Automático', 'Multi-moeda']
    },
    {
      title: 'Plataforma de OKRs',
      metric: '+22% de Meta',
      description: 'Sistema centralizado para desdobramento de metas e governança de indicadores críticos.',
      screens: [
        { name: 'Painel de Colaboração', layout: 'collaboration', theme: 'dark' },
        { name: 'Mapa de Calor de Metas', layout: 'okr_tree', theme: 'light' }
      ],
      details: ['Alertas via WhatsApp/Slack', 'Histórico de Desempenho', 'Análise de Desvio']
    },
    {
      title: 'IA Auditora de Ads',
      metric: 'ROI +15% Médio',
      description: 'Auditoria preditiva de criativos e escala de investimento baseada em inteligência de dados.',
      screens: [
        { name: 'Planejador de Orçamento IA', layout: 'ai_planner', theme: 'dark' },
        { name: 'Ranking de Criativos', layout: 'ads_cards', theme: 'light' }
      ],
      details: ['Análise de Sentimento NLP', 'Cálculo de LTV Preditivo', 'Filtro de Fraude']
    }
  ],
  automation: [
    {
      title: 'Inteligência de Mercado',
      metric: '10k SKUs/dia',
      description: 'Monitoramento contínuo de concorrência e atualização dinâmica de preços no e-commerce.',
      nodes: [
        { type: 'gatilho', name: 'Mudança de Preço' },
        { type: 'ação', name: 'Captura Concorrente' },
        { type: 'lógica', name: 'Trava de Margem' },
        { type: 'ação', name: 'Atualizar VTEX/ERP' }
      ]
    },
    {
      title: 'Gestão de Leads 360',
      metric: '< 2min Resposta',
      description: 'Distribuição inteligente de leads com enriquecimento de dados e qualificação via IA.',
      nodes: [
        { type: 'gatilho', name: 'Novo Lead Recebido' },
        { type: 'ação', name: 'Enriquecer Dados' },
        { type: 'lógica', name: 'Score do Lead (IA)' },
        { type: 'ação', name: 'Notificar Vendedor' }
      ]
    }
  ],
  cloud: [
    {
      title: 'Auditoria de Custos Cloud',
      metric: '-R$ 420k/ano',
      description: 'Rearquitetura de infraestrutura AWS/Azure focada em eliminação de desperdício.',
      screens: [
        { name: 'Saúde da Infraestrutura', layout: 'cloud_metrics', theme: 'dark' }
      ],
      details: ['Instâncias Spot Automáticas', 'Limpeza de Discos Órfãos', 'Resize de Bancos de Dados']
    }
  ]
};

// Fix: Make children optional to resolve TS error where they are reported as missing in JSX calls
const MacBookMock = ({ children, theme = 'dark' }: { children?: React.ReactNode, theme?: string }) => (
  <div className="relative mx-auto w-full max-w-[1000px] perspective-1000">
    <div className="bg-[#1a1a1a] rounded-t-[2.2rem] p-3 shadow-[0_50px_100px_rgba(0,0,0,0.8)] border-t border-x border-[#333]">
      <div className={`rounded-xl overflow-hidden h-[480px] md:h-[600px] relative border border-white/10 ${theme === 'dark' ? 'bg-[#0b0e14]' : 'bg-[#ffffff]'}`}>
        <div className={`absolute top-0 w-full h-12 flex items-center px-6 gap-6 z-30 border-b ${theme === 'dark' ? 'bg-[#151921] border-white/5' : 'bg-[#f1f3f6] border-black/5'}`}>
          <div className="flex gap-2">
            <div className="w-3.5 h-3.5 rounded-full bg-[#ff5f56]"></div>
            <div className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e]"></div>
            <div className="w-3.5 h-3.5 rounded-full bg-[#27c93f]"></div>
          </div>
          <div className={`flex-1 flex justify-center`}>
             <div className={`h-6 w-1/2 rounded-lg flex items-center px-4 ${theme === 'dark' ? 'bg-[#0b0e14] text-slate-600' : 'bg-white text-slate-300'} text-[10px] mono`}>
               growthops.cloud/admin/dashboard
             </div>
          </div>
        </div>
        <div className="pt-12 h-full w-full overflow-hidden">
          {children}
        </div>
      </div>
    </div>
    <div className="h-7 bg-[#1a1a1a] rounded-b-[2.5rem] relative shadow-2xl border-b-[6px] border-[#000]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-3.5 bg-[#111] rounded-b-2xl"></div>
    </div>
  </div>
);

// Fix: Make children optional to resolve TS error where they are reported as missing in JSX calls
const IPhoneMock = ({ children }: { children?: React.ReactNode }) => (
  <div className="relative mx-auto w-[320px] h-[650px] bg-[#000] rounded-[4rem] p-3 shadow-[0_0_100px_rgba(0,0,0,0.7)] border-[5px] border-[#1a1a1a] perspective-1000">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-44 h-9 bg-[#000] rounded-b-[2.5rem] z-40">
      <div className="absolute top-5 left-1/2 -translate-x-1/2 w-18 h-1.5 bg-[#1a1a1a] rounded-full"></div>
    </div>
    <div className="bg-[#0b0c10] w-full h-full rounded-[3.2rem] overflow-hidden relative border border-white/5">
       {children}
    </div>
  </div>
);

const SaaSPreview = ({ screen }: { screen: any }) => {
  const isDark = screen?.theme === 'dark';
  const [scenario, setScenario] = useState<'optimistic' | 'conservative'>('optimistic');
  const [plannerStep, setPlannerStep] = useState<'idle' | 'running' | 'results'>('idle');
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Revisão DRE Semanal', done: true },
    { id: 2, title: 'Audit Cloud Instances', done: false },
    { id: 3, title: 'Sync CRM leads', done: false }
  ]);

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const runPlanner = () => {
    setPlannerStep('running');
    setTimeout(() => setPlannerStep('results'), 2500);
  };

  return (
    <div className={`w-full h-full flex transition-colors duration-500 ${isDark ? 'bg-[#0b0e14] text-white' : 'bg-[#f8fafc] text-slate-900'}`}>
      <div className={`w-16 md:w-56 h-full border-r p-5 flex flex-col gap-10 ${isDark ? 'border-white/5' : 'border-slate-200'}`}>
        <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center font-black">GO</div>
        <div className="space-y-4">
           {[1,2,3,4].map(i => <div key={i} className={`h-2 rounded w-full ${isDark ? 'bg-white/10' : 'bg-slate-200'}`}></div>)}
        </div>
      </div>
      
      <div className="flex-1 p-8 md:p-12 overflow-y-auto">
        <header className="mb-10 flex justify-between items-end">
          <div>
            <div className="text-[10px] mono text-green-500 uppercase tracking-widest mb-2 font-black">ADMIN_INTERFACE_V4</div>
            <h4 className="text-3xl font-black tracking-tight">{screen?.name || 'Dashboard'}</h4>
          </div>
          {screen?.layout === 'projection_chart' && (
            <div className="flex bg-slate-900 p-1 rounded-lg border border-white/5">
              <button 
                onClick={() => setScenario('optimistic')}
                className={`px-4 py-1.5 text-[10px] font-black rounded ${scenario === 'optimistic' ? 'bg-green-500 text-slate-950' : 'text-slate-500'}`}
              >OTIMISTA</button>
              <button 
                onClick={() => setScenario('conservative')}
                className={`px-4 py-1.5 text-[10px] font-black rounded ${scenario === 'conservative' ? 'bg-green-500 text-slate-950' : 'text-slate-500'}`}
              >CONSERVADOR</button>
            </div>
          )}
        </header>

        {screen?.layout === 'projection_chart' && (
          <div className="space-y-8">
            <div className="h-48 flex items-end gap-2 border-b border-white/5 pb-1">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => {
                const base = scenario === 'optimistic' ? 20 : 10;
                const height = base + (m * (scenario === 'optimistic' ? 6 : 4));
                return (
                  <motion.div 
                    key={m}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    className="flex-1 bg-green-500/80 rounded-t hover:bg-green-500 transition-colors cursor-help"
                  />
                );
              })}
            </div>
            <div className="grid grid-cols-3 gap-6">
              {[
                { label: 'ROI Estimado', val: scenario === 'optimistic' ? '4.2x' : '2.1x' },
                { label: 'Payback', val: scenario === 'optimistic' ? '3 meses' : '7 meses' },
                { label: 'EBITDA Proj.', val: scenario === 'optimistic' ? '+48%' : '+22%' }
              ].map(stat => (
                <div key={stat.label} className={`p-6 rounded-2xl border ${isDark ? 'bg-white/5 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <p className="text-[10px] font-black uppercase text-slate-500 mb-2">{stat.label}</p>
                  <p className="text-2xl font-black text-green-500">{stat.val}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {screen?.layout === 'collaboration' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className={`p-8 rounded-2xl border ${isDark ? 'bg-white/5 border-white/5' : 'bg-white border-slate-200'}`}>
              <h5 className="text-sm font-black uppercase mb-6 text-slate-500">Fluxo de Tarefas (Clique para completar)</h5>
              <div className="space-y-4">
                {tasks.map(task => (
                  <button 
                    key={task.id}
                    onClick={() => toggleTask(task.id)}
                    className={`w-full p-4 rounded-xl border flex items-center justify-between transition-all ${
                      task.done 
                        ? 'bg-green-500/10 border-green-500/30' 
                        : isDark ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'
                    }`}
                  >
                    <span className={`text-xs font-bold ${task.done ? 'text-green-500' : 'text-slate-400'}`}>{task.title}</span>
                    <div className={`w-5 h-5 rounded border ${task.done ? 'bg-green-500 border-green-500' : 'border-slate-500'} flex items-center justify-center`}>
                      {task.done && <span className="text-slate-950 font-black text-[10px]">✓</span>}
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-6">
               <div className={`p-6 rounded-2xl border ${isDark ? 'bg-white/5 border-white/5' : 'bg-white border-slate-200'}`}>
                  <p className="text-[10px] font-black uppercase text-slate-500 mb-4">Progresso do Sprint</p>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-green-500" 
                      initial={{ width: 0 }}
                      animate={{ width: `${(tasks.filter(t => t.done).length / tasks.length) * 100}%` }}
                    />
                  </div>
               </div>
               <div className={`flex-1 p-6 rounded-2xl border ${isDark ? 'bg-white/5 border-white/5' : 'bg-white border-slate-200'}`}>
                  <p className="text-[10px] font-black uppercase text-slate-500 mb-4">Chat do Squad</p>
                  <div className="space-y-3">
                    <div className="flex gap-2">
                       <div className="w-6 h-6 rounded-full bg-slate-500"></div>
                       <div className="bg-slate-800 p-3 rounded-lg text-[10px] text-slate-300">DRE finalizada. Revisar?</div>
                    </div>
                    <div className="flex gap-2 flex-row-reverse">
                       <div className="w-6 h-6 rounded-full bg-green-500"></div>
                       <div className="bg-green-500/20 p-3 rounded-lg text-[10px] text-green-500">Auditado. 100% OK.</div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        )}

        {screen?.layout === 'ai_planner' && (
          <div className="space-y-8">
            <div className="flex items-center justify-between bg-green-500/5 p-6 rounded-2xl border border-green-500/20">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center text-2xl">🧠</div>
                  <div>
                    <h5 className="font-black">Auditoria Preditiva IA</h5>
                    <p className="text-xs text-slate-400">Analise cenários de investimento em segundos.</p>
                  </div>
               </div>
               <button 
                onClick={runPlanner}
                disabled={plannerStep === 'running'}
                className="px-8 py-3 bg-green-500 text-slate-950 font-black uppercase tracking-widest text-[10px] rounded-lg hover:bg-white transition-all disabled:opacity-50"
               >
                 {plannerStep === 'running' ? 'ANALISANDO...' : 'EXECUTAR AUDITORIA'}
               </button>
            </div>

            <AnimatePresence mode="wait">
              {plannerStep === 'running' && (
                <motion.div 
                  key="running"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-green-500"
                      initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 2.5 }}
                    />
                  </div>
                  <p className="text-center mono text-[10px] text-green-500 animate-pulse">PROCESSANDO_1400_VARIAVEIS_DE_MERCADO...</p>
                </motion.div>
              )}

              {plannerStep === 'results' && (
                <motion.div 
                  key="results"
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-2 gap-6"
                >
                  <div className="p-8 rounded-2xl border border-white/5 bg-white/5">
                    <p className="text-[10px] font-black text-slate-500 uppercase mb-4">Custo Atual (Manual)</p>
                    <p className="text-4xl font-black text-red-400">R$ 142k/mês</p>
                  </div>
                  <div className="p-8 rounded-2xl border border-green-500/30 bg-green-500/10">
                    <p className="text-[10px] font-black text-green-500 uppercase mb-4">Custo Otimizado (Growth IA)</p>
                    <p className="text-4xl font-black text-green-500">R$ 18k/mês</p>
                  </div>
                  <div className="col-span-2 p-6 bg-slate-900 border border-white/5 rounded-xl font-mono text-[10px] text-slate-500">
                    <p className="text-green-500 font-black mb-2">Sugestão do GrowthBot:</p>
                    <p>Realoque R$ 40k para infraestrutura Spot e reduza redundância de APIs no ERP.</p>
                  </div>
                </motion.div>
              )}

              {plannerStep === 'idle' && (
                <motion.div 
                  key="idle"
                  className="h-48 flex items-center justify-center border-2 border-dashed border-white/5 rounded-2xl"
                >
                  <p className="text-slate-600 font-bold uppercase tracking-widest text-xs">Clique no botão para iniciar a análise</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {screen?.layout === 'data_grid' && (
          <div className={`rounded-2xl border ${isDark ? 'bg-white/5 border-white/5' : 'bg-white border-slate-200 shadow-sm'} overflow-hidden`}>
            <table className="w-full text-left">
              <thead className="bg-slate-500/5 text-[10px] font-black uppercase tracking-widest">
                <tr>
                  <th className="p-5">Entidade</th>
                  <th className="p-5">Status</th>
                  <th className="p-5">Valor</th>
                </tr>
              </thead>
              <tbody className="text-xs">
                {[1, 2, 3, 4, 5].map(i => (
                  <tr key={i} className="border-t border-white/5">
                    <td className="p-5 font-bold">Holding #{i}</td>
                    <td className="p-5">
                      <span className="px-2 py-1 bg-green-500/10 text-green-500 rounded text-[9px] font-black">SINCRONIZADO</span>
                    </td>
                    <td className="p-5 mono">R$ {(i * 120).toFixed(2)}k</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

const N8nCanvas = ({ nodes }: { nodes: any[] }) => (
  <div className="w-full h-full bg-[#0d0f14] relative overflow-hidden p-10 font-sans">
    <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#22c55e 1.5px, transparent 0)', backgroundSize: '25px 25px' }}></div>
    
    <div className="flex flex-col gap-12 relative z-10 pt-16">
      {nodes.map((node, i) => (
        <motion.div
          key={node.name}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.2 }}
          className="relative flex flex-col items-center"
        >
          <div className="bg-[#1a1e26] border border-white/5 w-[240px] rounded-2xl shadow-2xl p-4 flex items-center gap-4 relative group">
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${
              node.type.includes('gatilho') ? 'bg-orange-500' :
              node.type.includes('lógica') ? 'bg-blue-500' :
              'bg-green-500'
            }`}></div>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center border bg-white/5 border-white/10 group-hover:scale-110 transition-transform">
               {/* Usando o logo oficial do n8n */}
               <img src="https://cdn.simpleicons.org/n8n/ff6c37" className="w-6 h-6 object-contain" alt="n8n" />
            </div>
            <div className="text-left">
              <div className="text-[7px] text-slate-500 font-black uppercase tracking-widest mb-1">{node.type}</div>
              <div className="text-[10px] font-black text-white uppercase tracking-tight">{node.name}</div>
            </div>
          </div>
          {i < nodes.length - 1 && (
            <div className="h-12 w-[1px] bg-green-500/20 relative">
               <motion.div animate={{ y: [0, 48] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-green-500 rounded-full -left-[2px] absolute" />
            </div>
          )}
        </motion.div>
      ))}
    </div>
    
    <div className="absolute left-0 top-0 bottom-0 w-16 bg-[#151921] border-r border-white/5 flex flex-col items-center py-10 gap-10">
       <img src="https://cdn.simpleicons.org/n8n/ff6c37" className="w-8 h-8 object-contain" alt="n8n" />
       {[1, 2, 3, 4].map(i => <div key={i} className="w-6 h-6 rounded bg-slate-500/10"></div>)}
    </div>
  </div>
);

const Cases: React.FC = () => {
  const [activeTab, setActiveTab] = useState('saas');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [screenIndex, setScreenIndex] = useState(0);

  useEffect(() => {
    const caseInterval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % (casesData[activeTab as keyof typeof casesData] as any).length);
      setScreenIndex(0);
    }, 12000);
    
    const screenInterval = setInterval(() => {
      const currentCategory = (casesData[activeTab as keyof typeof casesData] as any);
      if (currentCategory[currentIndex].screens) {
        setScreenIndex((prev) => (prev + 1) % currentCategory[currentIndex].screens.length);
      }
    }, 4000);

    return () => {
      clearInterval(caseInterval);
      clearInterval(screenInterval);
    };
  }, [activeTab, currentIndex]);

  const currentCase = (casesData[activeTab as keyof typeof casesData] as any)[currentIndex];
  const currentScreen = currentCase.screens ? currentCase.screens[screenIndex] : null;

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-black mb-6">Nossos <span className="text-green-500">Cases</span> de Sucesso</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {caseCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => { setActiveTab(cat.id); setCurrentIndex(0); setScreenIndex(0); }}
              className={`px-8 py-3 mono text-[10px] font-black uppercase tracking-widest border transition-all rounded-full ${
                activeTab === cat.id 
                  ? 'bg-green-500 text-slate-950 border-green-500 shadow-xl' 
                  : 'bg-transparent text-slate-500 border-white/5 hover:border-green-500/40 hover:text-green-500'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[650px]">
        <div className="space-y-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCase.title}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              className="space-y-6"
            >
              <div className="inline-block px-3 py-1 rounded bg-green-500/10 border border-green-500/20 font-black text-green-500 text-[10px] uppercase tracking-widest italic">
                {activeTab.toUpperCase()}_SYSTEM_ACTIVE
              </div>
              <h3 className="text-4xl md:text-6xl font-black text-white tracking-tight">{currentCase.title}</h3>
              <p className="text-6xl md:text-8xl font-black italic text-green-500 tracking-tighter leading-none">{currentCase.metric}</p>
              <p className="text-xl text-slate-400 font-medium italic leading-relaxed">"{currentCase.description}"</p>
              
              <div className="grid grid-cols-2 gap-4">
                {(currentCase.details || currentCase.nodes?.map((n:any) => n.name) || []).slice(0, 4).map((tag: string) => (
                  <div key={tag} className="flex items-center gap-2">
                     <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                     <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{tag}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="w-full relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab + (currentScreen?.name || 'static')}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
            >
              {activeTab === 'saas' || activeTab === 'cloud' ? (
                <MacBookMock theme={currentScreen?.theme}>
                  <SaaSPreview screen={currentScreen} />
                </MacBookMock>
              ) : (
                <IPhoneMock>
                  <N8nCanvas nodes={currentCase.nodes} />
                </IPhoneMock>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Cases;
