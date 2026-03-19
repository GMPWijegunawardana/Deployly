import { motion } from 'framer-motion';
import { Terminal, Shield, Zap, Cloud, Code, GitBranch, ArrowRight, CheckCircle2 } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import PricingCard from '../components/PricingCard';
import TestimonialCard from '../components/TestimonialCard';
import HeroBackground from '../components/HeroBackground';
import { Link } from 'react-router-dom';

const Home = () => {
  const containerVars = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="flex flex-col w-full overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 pb-32">
        <HeroBackground />

        <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-primary/20 text-sm text-primary font-medium"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
            </span>
            Accelerate your delivery cycle today
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight max-w-5xl"
          >
            Automate. Scale. <br className="hidden md:block"/>
            <span className="text-gradient">Deliver Faster.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mb-12 leading-relaxed"
          >
            Premium DevOps & QA outsourcing for modern startups. We handle the complex infrastructure and testing so you can focus on building your core product.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/contact" className="px-8 py-4 rounded-full bg-primary text-white font-medium hover:bg-blue-600 transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)] flex items-center justify-center gap-2 group">
              Start Free Consultation
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/services" className="px-8 py-4 rounded-full glass-panel font-medium hover:bg-white/5 transition-all flex items-center justify-center">
              Explore Our Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Engineering Excellence</h2>
            <p className="text-gray-400">Our comprehensive suite of services ensures your application scales seamlessly and operates flawlessly.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard 
              icon={GitBranch}
              title="CI/CD Pipeline Setup"
              description="Automated build, test, and deployment pipelines that deliver your code to production securely and reliably."
              features={['GitHub Actions / GitLab CI', 'Docker Containerization', 'Zero-downtime deployments']}
              link="/services/cicd-implementation"
              delay={0.1}
            />
            <ServiceCard 
              icon={Cloud}
              title="Cloud Infrastructure"
              description="Scalable, resilient, and cost-optimized cloud architectures designed for high performance."
              features={['AWS / GCP / Azure', 'Infrastructure as Code (Terraform)', 'Kubernetes Orchestration']}
              link="/services/cloud-infrastructure"
              delay={0.2}
            />
            <ServiceCard 
              icon={Shield}
              title="QA Automation & Security"
              description="Comprehensive automated testing suites and security scanning to catch bugs before they reach your users."
              features={['End-to-end Testing (Cypress/Playwright)', 'API Testing', 'Security Vulnerability Scanning']}
              link="/services/performance-security"
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Stats/Benefits Section */}
      <section className="py-24 border-y border-white/5 bg-white dark:bg-surface/30 relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-secondary/10 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVars}
            >
              <motion.h2 variants={itemVars} className="text-3xl md:text-4xl font-bold mb-6">Why Startups Choose <span className="text-gradient">Deployly</span></motion.h2>
              <motion.p variants={itemVars} className="text-gray-400 mb-8 leading-relaxed">
                We've built infrastructure and QA processes for dozens of high-growth startups. We know exactly what you need at your current stage, and where you'll need to go next.
              </motion.p>
              
              <div className="space-y-4">
                {[
                  'Deploy 5x faster with automated pipelines',
                  'Reduce infrastructure costs by up to 40%',
                  'Catch 90% of bugs before production',
                  '24/7 Monitoring and incident response'
                ].map((benefit, i) => (
                  <motion.div key={i} variants={itemVars} className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary shrink-0" size={20} />
                    <span className="text-gray-300">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-2 gap-6"
            >
              <div className="glass-card p-8 text-center flex flex-col items-center justify-center transform translate-y-6">
                <Zap className="text-yellow-400 mb-4" size={32} />
                <div className="text-4xl font-extrabold text-white mb-2">99.99%</div>
                <div className="text-sm text-gray-400">Uptime Guarantee</div>
              </div>
              <div className="glass-card p-8 text-center flex flex-col items-center justify-center">
                <Code className="text-secondary mb-4" size={32} />
                <div className="text-4xl font-extrabold text-white mb-2">150+</div>
                <div className="text-sm text-gray-400">Pipelines Built</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Transparent Pricing</h2>
            <p className="text-gray-400">Simple, predictable pricing designed for growing startups. No hidden fees.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <PricingCard 
              title="Starter"
              price="99"
              description="Perfect for early-stage startups needing basic automation."
              features={[
                'Basic CI/CD pipeline setup',
                'GitHub/GitLab integration',
                'Basic infrastructure setup',
                'Community support'
              ]}
              delay={0.1}
            />
            <PricingCard 
              title="Growth"
              price="499"
              description="Ideal for scaling teams with complex deployments."
              features={[
                'Advanced CI/CD with Docker',
                'QA Automation Setup (Web)',
                'Staging & Prod Environments',
                'Email Support (24h SLA)'
              ]}
              isPopular={true}
              delay={0.2}
            />
            <PricingCard 
              title="Pro"
              price="999"
              description="Complete DevOps and QA integration for enterprise needs."
              features={[
                'Full DevOps Pipeline',
                'Advanced QA + API Testing',
                '24/7 Monitoring Setup',
                'Dedicated Slack Channel',
                'Weekly Status Meetings'
              ]}
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 border-t border-white/5 bg-white dark:bg-surface/20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Loved by Engineering Leaders</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <TestimonialCard 
              name="Sarah Jenkins"
              role="CTO"
              company="TechFlow"
              content="Deployly completely transformed how we deploy. What used to take hours of manual work now happens in minutes automatically. Best investment our engineering team made."
              delay={0.1}
            />
            <TestimonialCard 
              name="Michael Chang"
              role="VP of Engineering"
              company="DataSync"
              content="Their QA automation caught several critical bugs before our big launch. The team is incredibly knowledgeable and feels like an extension of our own company."
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 opacity-50" />
        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white max-w-3xl mx-auto">Ready to supercharge your engineering team?</h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">Join the dozens of startups delivering better software faster with Deployly.</p>
          <Link to="/contact" className="px-10 py-5 rounded-full bg-white text-white dark:text-black font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.3)] inline-block">
            Get Started Today
          </Link>
        </div>
      </section>
      
    </div>
  );
};

export default Home;
