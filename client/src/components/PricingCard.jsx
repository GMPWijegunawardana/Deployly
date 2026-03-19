import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const PricingCard = ({ title, price, description, features, isPopular, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={`relative rounded-3xl p-8 h-full flex flex-col ${
        isPopular 
          ? 'bg-gradient-to-b from-surface/80 to-surface border-2 border-primary/50 shadow-[0_0_30px_rgba(59,130,246,0.2)]' 
          : 'glass-card border-white/10'
      }`}
    >
      {isPopular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary to-secondary text-white px-4 py-1 rounded-full text-xs font-bold tracking-wider uppercase shadow-lg">
          Most Popular
        </div>
      )}
      
      <div className="mb-8">
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-gray-400 text-sm mb-6 h-10">{description}</p>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-extrabold text-white">${price}</span>
          <span className="text-gray-400 font-medium">/mo</span>
        </div>
      </div>
      
      <ul className="flex flex-col gap-4 mb-8 flex-grow">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
            <Check className="text-primary mt-0.5 shrink-0" size={18} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      
      <button 
        className={`w-full py-4 rounded-xl font-bold transition-all shadow-lg mt-auto ${
          isPopular 
            ? 'bg-primary text-white hover:bg-blue-600 shadow-primary/30 hover:shadow-primary/50' 
            : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
        }`}
      >
        Get Started
      </button>
    </motion.div>
  );
};

export default PricingCard;
