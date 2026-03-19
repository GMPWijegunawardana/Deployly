import { motion } from 'framer-motion';
import { GitCommit, Terminal, Activity, ShieldCheck, Box, Anchor, Rocket, Hexagon } from 'lucide-react';
import { useState, useEffect } from 'react';

const stages = [
  { id: 'code', label: 'Commit', icon: GitCommit },
  { id: 'build', label: 'Build', icon: Terminal },
  { id: 'test', label: 'Test', icon: Activity },
  { id: 'sec', label: 'DevSec', icon: ShieldCheck },
  { id: 'container', label: 'Package', icon: Box },
  { id: 'helm', label: 'Helm', icon: Anchor },
  { id: 'argocd', label: 'Deploy', icon: Rocket },
  { id: 'k8s', label: 'Scale', icon: Hexagon },
];

const HeroBackground = () => {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % stages.length);
    }, 2000); 
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Soft Lighting Gradients */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[100px] mix-blend-screen" />

      {/* Subtle Pipeline fixed at the bottom of the hero section */}
      <div className="absolute bottom-12 left-0 right-0 w-full flex justify-center opacity-70">
        <div className="relative w-full max-w-5xl px-4 md:px-12 flex items-center justify-between">
          
          {/* Continuous connecting line */}
          <div className="absolute top-1/2 left-12 right-12 h-[1px] bg-white/10 -translate-y-1/2" />
          
          {/* Animated pulse flowing through the line */}
          <motion.div 
            className="absolute top-1/2 left-0 h-[2px] w-[20vw] bg-gradient-to-r from-transparent via-primary to-transparent -translate-y-1/2"
            animate={{ x: ['-20vw', '100vw'] }}
            transition={{ duration: stages.length * 2, repeat: Infinity, ease: "linear" }}
          />

          {stages.map((stage, idx) => {
            const isActive = activeStage === idx;
            const Icon = stage.icon;
            
            return (
              <div key={stage.id} className="relative z-10 flex flex-col items-center gap-3">
                <div 
                  className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center border transition-all duration-700 backdrop-blur-md
                    ${isActive 
                      ? 'bg-primary/20 border-primary/50 text-primary shadow-[0_0_20px_rgba(59,130,246,0.3)] scale-110 md:scale-125' 
                      : 'bg-white dark:bg-surface/40 border-white/5 text-gray-400 scale-100'
                    }`}
                >
                  <Icon size={18} className={isActive ? '' : 'opacity-50'} />
                </div>
                
                <div 
                  className={`absolute top-full mt-3 text-[9px] md:text-[10px] font-bold tracking-widest uppercase transition-all duration-700 whitespace-nowrap
                    ${isActive 
                      ? 'text-primary opacity-100 translate-y-0 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]' 
                      : 'text-gray-600 opacity-40 translate-y-1 hidden md:block'
                    }`}
                >
                  {stage.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
    </div>
  );
};

export default HeroBackground;
