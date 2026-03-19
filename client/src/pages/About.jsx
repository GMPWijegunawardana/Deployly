import { motion } from 'framer-motion';
import { Target, Eye, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="flex flex-col w-full overflow-hidden pb-24">
      {/* Page Header */}
      <section className="relative pt-32 pb-20 border-b border-white/5">
        <div className="container mx-auto px-6 md:px-12 text-center relative z-10 text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            About <span className="text-gradient">Deployly</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            We are a team of passionate platform engineers dedicated to helping companies ship better software, faster.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] rounded-full pointer-events-none" />
            <Target className="text-primary mb-6" size={40} />
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-400 leading-relaxed">
              To democratize enterprise-grade infrastructure and DevOps practices for startups and growing businesses. 
              We believe that powerful automation should not be restricted only to tech giants.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/20 blur-[50px] rounded-full pointer-events-none" />
            <Eye className="text-secondary mb-6" size={40} />
            <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-gray-400 leading-relaxed">
              To become the backbone of software delivery for modern engineering teams worldwide, enabling developers 
              to focus entirely on writing business logic rather than wrestling with servers and configurations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-12 container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-3">
            <Users className="text-primary" />
            Leadership Team
          </h2>
          <p className="text-gray-400">Led by industry veterans who have scaled infrastructure at elite tech organizations.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
             { name: 'Alex Rivera', role: 'CEO & Founder', bg: 'bg-blue-900/40' },
             { name: 'David Chen', role: 'Head of Infrastructure', bg: 'bg-purple-900/40' },
             { name: 'Maya Patel', role: 'VP of QA Automation', bg: 'bg-emerald-900/40' },
             { name: 'James Wilson', role: 'Lead DevOps Engineer', bg: 'bg-amber-900/40' },
          ].map((member, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group text-center cursor-pointer"
            >
              <div className={`w-full aspect-square rounded-3xl ${member.bg} border border-white/10 mb-6 group-hover:border-primary/50 transition-colors flex items-center justify-center overflow-hidden`}>
                {/* Placeholder graphic for person */}
                <div className="text-5xl opacity-40">👨‍💻</div>
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">{member.name}</h3>
              <p className="text-sm text-gray-400">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
