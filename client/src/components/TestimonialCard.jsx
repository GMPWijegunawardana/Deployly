import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const TestimonialCard = ({ name, role, company, content, rating = 5, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="glass-card p-8 group relative"
    >
      <Quote className="absolute top-6 right-6 text-white/5 group-hover:text-primary/10 transition-colors duration-500" size={60} />
      
      <div className="flex gap-1 mb-6">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} className="text-yellow-500 fill-yellow-500" size={16} />
        ))}
      </div>
      
      <p className="text-gray-300 mb-8 italic leading-relaxed relative z-10">"{content}"</p>
      
      <div className="flex items-center gap-4 mt-auto">
        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-secondary p-[2px]">
          <div className="w-full h-full rounded-full bg-surface flex items-center justify-center font-bold text-lg text-white">
            {name.charAt(0)}
          </div>
        </div>
        <div>
          <h4 className="font-bold text-white text-sm">{name}</h4>
          <p className="text-xs text-gray-400">{role}, <span className="text-primary/80">{company}</span></p>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
