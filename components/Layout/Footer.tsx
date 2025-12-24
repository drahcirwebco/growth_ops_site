
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Step = 'init' | 'name' | 'phone' | 'company' | 'employees' | 'industry' | 'finished';

interface FormData {
  name: string;
  phone: string;
  company: string;
  employees: string;
  industry: string;
}

const Footer: React.FC = () => {
  const [isFormActive, setIsFormActive] = useState(false);
  const [currentStep, setCurrentStep] = useState<Step>('name');
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    company: '',
    employees: '',
    industry: '',
  });
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isFormActive && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isFormActive, currentStep]);

  const handleStart = () => {
    setIsFormActive(true);
    setCurrentStep('name');
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const currentVal = inputValue.trim();
    
    switch (currentStep) {
      case 'name':
        setFormData(prev => ({ ...prev, name: currentVal }));
        setCurrentStep('phone');
        break;
      case 'phone':
        setFormData(prev => ({ ...prev, phone: currentVal }));
        setCurrentStep('company');
        break;
      case 'company':
        setFormData(prev => ({ ...prev, company: currentVal }));
        setCurrentStep('employees');
        break;
      case 'employees':
        setFormData(prev => ({ ...prev, employees: currentVal }));
        setCurrentStep('industry');
        break;
      case 'industry':
        setFormData(prev => ({ ...prev, industry: currentVal }));
        setCurrentStep('finished');
        break;
    }
    setInputValue('');
  };

  const getQuestion = () => {
    switch (currentStep) {
      case 'name': return "Olá, sou o Arquiteto da Growth Ops. Para começar, qual o seu nome?";
      case 'phone': return `Prazer, ${formData.name.split(' ')[0]}. Qual o seu WhatsApp?`;
      case 'company': return "Qual o nome da sua empresa?";
      case 'employees': return "Quantos colaboradores?";
      case 'industry': return "Qual o ramo de atuação?";
      default: return "";
    }
  };

  return (
    <footer className="w-full text-center px-4 md:px-6 pb-10 md:pb-20 mt-20 md:mt-32 relative overflow-hidden flex flex-col justify-end min-h-[500px] md:min-h-[600px]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] md:w-[800px] h-[300px] sm:h-[600px] md:h-[800px] bg-green-500/5 blur-[80px] md:blur-[120px] rounded-full -z-10"></div>
      
      <div className="max-w-4xl mx-auto mb-20 md:mb-32 w-full">
        <AnimatePresence mode="wait">
          {!isFormActive ? (
            <motion.div
              key="cta-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full px-4"
            >
              <h2 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter mb-6 md:mb-8 leading-[0.9]">
                Pare de financiar o <span className="text-green-500 italic">caos operacional.</span>
              </h2>
              
              <p className="text-base md:text-2xl text-slate-400 mb-8 md:mb-12 max-w-2xl mx-auto">
                Inicie agora o seu diagnóstico com nossa IA e descubra onde sua operação está vazando dinheiro.
              </p>

              <button 
                onClick={handleStart}
                className="w-full sm:w-auto px-8 md:px-12 py-5 md:py-6 bg-green-500 text-slate-950 font-black uppercase tracking-widest text-sm md:text-lg hover:bg-white transition-all shadow-[0_0_50px_rgba(34,197,94,0.4)] group relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-4">
                  Falar com a Growth Ops agora
                  <span className="inline-block group-hover:translate-x-2 transition-transform">→</span>
                </span>
              </button>
            </motion.div>
          ) : currentStep !== 'finished' ? (
            <motion.div
              key="ai-form"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-900/60 border border-green-500/30 backdrop-blur-xl p-6 md:p-16 rounded-2xl md:rounded-3xl text-left relative overflow-hidden shadow-[0_0_100px_rgba(34,197,94,0.1)] mx-4"
            >
              <div className="flex justify-between items-center mb-6 md:mb-10 border-b border-white/5 pb-4 md:pb-6">
                <div className="flex items-center gap-2 md:gap-3">
                  <div className="w-2 h-2 md:w-3 md:h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="mono text-[8px] md:text-xs text-green-500 uppercase tracking-widest font-black">AI_DIAGNOSTIC_ACTIVE</span>
                </div>
                <div className="mono text-[8px] md:text-[10px] text-slate-500">SECURE_CORE_V2</div>
              </div>

              <div className="space-y-6 md:space-y-8">
                <motion.p 
                  key={currentStep}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-xl md:text-3xl font-black text-white leading-tight"
                >
                  <span className="text-green-500 mr-2 md:mr-4 italic">GrowthBot:</span>
                  {getQuestion()}
                </motion.p>

                <form onSubmit={handleNext} className="relative group">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Responda aqui..."
                    className="w-full bg-transparent border-b-2 border-white/10 py-3 md:py-4 text-lg md:text-2xl font-bold text-green-400 placeholder:text-slate-700 focus:outline-none focus:border-green-500 transition-colors uppercase"
                  />
                  <div className="absolute right-0 bottom-2 md:bottom-4 mono text-[8px] md:text-[10px] text-slate-600">
                    ENTER_TO_CONTINUE
                  </div>
                </form>
              </div>

              <div className="mt-10 md:mt-16 h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-green-500"
                  initial={{ width: '0%' }}
                  animate={{ 
                    width: `${(['name', 'phone', 'company', 'employees', 'industry'].indexOf(currentStep) + 1) * 20}%` 
                  }}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="finished"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-slate-900/40 border border-green-500 p-8 md:p-12 rounded-2xl md:rounded-3xl mx-4"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 md:mb-8 shadow-[0_0_30px_#22c55e]">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#020617" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <h2 className="text-2xl md:text-4xl font-black mb-4 uppercase tracking-tighter">Diagnóstico Recebido</h2>
              <p className="text-slate-400 text-sm md:text-lg mb-8 mono uppercase tracking-widest text-[10px]">
                Entraremos em contato em breve.
              </p>
              <button 
                onClick={() => { setIsFormActive(false); setCurrentStep('name'); }}
                className="text-green-500 font-bold uppercase tracking-widest text-[10px] md:text-xs hover:text-white transition-colors"
              >
                Voltar ao site
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="max-w-7xl mx-auto pt-10 md:pt-20 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10 w-full">
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
          <span className="text-lg md:text-xl font-black tracking-tighter uppercase italic">
            Growth <span className="text-green-500">Ops</span>
          </span>
          <span className="text-slate-600 mono text-[8px] md:text-[10px]">© 2024 - ALL_RIGHTS_RESERVED</span>
        </div>

        <div className="flex gap-6 md:gap-10">
          <a href="#" className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-green-500 transition-colors">LinkedIn</a>
          <a href="#" className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-green-500 transition-colors">Email</a>
        </div>
        
        <div className="flex items-center gap-2 mono text-[8px] md:text-[10px] text-green-500/50">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></div>
          SERVER_STATUS: OPTIMAL
        </div>
      </div>
    </footer>
  );
};

export default Footer;
