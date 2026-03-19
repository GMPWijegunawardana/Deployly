import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ServiceCard = ({ icon: Icon, title, description, features, link = "#", delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="glass-card p-8 group h-full flex flex-col relative overflow-hidden"
    >
      {/* Decorative gradient blob */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 blur-[50px] rounded-full group-hover:bg-primary/30 transition-colors duration-500 pointer-events-none" />
      
      <div className="w-14 h-14 rounded-2xl bg-surface border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-primary/50 transition-all duration-300 relative z-10 shadow-lg">
        <Icon className="text-primary" size={28} />
      </div>
      
      <h3 className="text-xl font-bold text-white mb-3 relative z-10">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow relative z-10">
        {description}
      </p>
      
      {features && (
        <ul className="flex flex-col gap-2 relative z-10 mb-6 mt-auto">
           {features.map((feature, idx) => (
            <li key={idx} className="flex items-center gap-2 text-xs text-gray-300">
              <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
              {feature}
            </li>
          ))}
        </ul>
      )}
      
      <div className="mt-auto relative z-10">
         <Link to={link} className="text-sm font-medium text-primary hover:text-white flex items-center gap-2 cursor-pointer transition-colors group/btn inline-flex">
           Learn more 
           <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
         </Link>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
