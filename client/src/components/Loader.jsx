import { motion, AnimatePresence } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { useState, useEffect } from 'react';

const Loader = ({ onLoadingComplete }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
      if (onLoadingComplete) onLoadingComplete();
    }, 2000); // 2 seconds loader

    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            {/* Glowing background blob */}
            <div className="absolute inset-0 bg-primary/20 blur-[60px] rounded-full scale-150 animate-pulse" />
            
            <div className="relative flex flex-col items-center z-10">
              <div className="w-24 h-24 glass-panel rounded-3xl flex items-center justify-center border border-white/10 mb-8 relative overflow-hidden group">
                {/* Scanning line effect */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/30 to-transparent h-[200%]"
                  animate={{ y: ["-100%", "100%"] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                />
                <Terminal className="text-primary relative z-10 w-12 h-12" />
              </div>
              
              <div className="flex gap-2">
                <span className="font-bold text-3xl tracking-tighter text-white">
                  Deploy<span className="text-gradient">ly</span>
                </span>
              </div>
              
              <div className="mt-8 flex gap-2 w-32 justify-center">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-primary"
                    animate={{ 
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 1, 0.3]
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.2
                    }}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-4 tracking-widest uppercase font-medium">Initializing Systems</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;
