import { motion } from 'framer-motion';
import { Settings, Shield, Cloud, Server, Database, Activity, RefreshCw } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';

const Services = () => {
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
      {/* Page Header */}
      <section className="relative pt-32 pb-20 border-b border-white/5">
        <div className="absolute inset-0 bg-primary/5 mix-blend-overlay pointer-events-none" />
        <div className="container mx-auto px-6 md:px-12 text-center relative z-10 text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Engineering <span className="text-gradient">Services</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Automate your infrastructure to scale with confidence. We provide end-to-end DevOps and QA solutions to accelerate your delivery capability.
          </motion.p>
        </div>
      </section>

      {/* DevOps Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute left-0 top-1/4 w-96 h-96 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-4">
              <Server className="text-primary" size={32} />
              DevOps Automation
            </h2>
            <p className="text-gray-400 max-w-3xl">Streamline your software delivery process with modern tooling and infrastructure as code methodologies.</p>
          </div>
          
          <motion.div 
            variants={containerVars}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <motion.div variants={itemVars}>
              <ServiceCard 
                 icon={RefreshCw}
                 title="CI/CD Implementation"
                 description="Automate testing, builds, and deployments with robust pipelines using GitHub Actions, GitLab CI, or Jenkins."
                 link="/services/cicd-implementation"
              />
            </motion.div>
            <motion.div variants={itemVars}>
              <ServiceCard 
                 icon={Cloud}
                 title="Cloud Infrastructure"
                 description="Architect and deploy scalable infrastructure on AWS, GCP, or Azure using Terraform and Pulumi."
                 link="/services/cloud-infrastructure"
              />
            </motion.div>
            <motion.div variants={itemVars}>
              <ServiceCard 
                 icon={Settings}
                 title="Container Orchestration"
                 description="Migrate applications to Docker containers and manage them at scale using Kubernetes."
                 link="/services/container-orchestration"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* QA Section */}
      <section className="py-24 bg-white dark:bg-surface/30 relative overflow-hidden border-t border-white/5">
        <div className="absolute right-0 top-1/4 w-96 h-96 bg-secondary/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="mb-16 text-right flex flex-col items-end">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-4">
              QA & Testing
              <Shield className="text-secondary" size={32} />
            </h2>
            <p className="text-gray-400 max-w-3xl text-right">Ensure application quality regressions are caught early with extensive automated test suites and robust monitoring.</p>
          </div>
          
          <motion.div 
            variants={containerVars}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <motion.div variants={itemVars}>
              <ServiceCard 
                 icon={Activity}
                 title="E2E UI Automation"
                 description="Simulate complete user journeys across browsers using Cypress, Playwright, or Selenium."
                 link="/services/e2e-ui-automation"
              />
            </motion.div>
            <motion.div variants={itemVars}>
              <ServiceCard 
                 icon={Database}
                 title="API & Backend Testing"
                 description="Ensure data integrity and swift API responses using Postman, Jest, or REST Assured."
                 link="/services/api-backend-testing"
              />
            </motion.div>
            <motion.div variants={itemVars}>
              <ServiceCard 
                 icon={Shield}
                 title="Performance & Security"
                 description="Load test applications and scan for OWASP vulnerabilities to ensure production readiness."
                 link="/services/performance-security"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
