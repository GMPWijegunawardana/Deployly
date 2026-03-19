import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, GitBranch, Cloud, Settings, Activity, Database, Shield } from 'lucide-react';

const serviceData = {
  'cicd-implementation': {
    title: 'CI/CD Implementation',
    icon: GitBranch,
    description: 'We build robust, automated pipelines that seamlessly take your code from commit to production without manual intervention. Our pipelines are designed to catch regressions early and deploy features swiftly.',
    works: [
      'Automated testing integration ensuring quality gates are passed',
      'Containerization strategy providing parity across environments',
      'Zero-downtime deployment practices (Blue/Green, Canary)',
      'Custom GitHub Actions, GitLab CI, or Jenkins pipelines',
      'Automated rollback mechanisms in case of production failures'
    ],
    benefits: ['5x faster deployment frequency', 'Eliminate manual deployment errors', 'Improve developer productivity']
  },
  'cloud-infrastructure': {
    title: 'Cloud Infrastructure',
    icon: Cloud,
    description: 'We architect and provision scalable, secure, and cost-efficient cloud environments. We treat your infrastructure as code to ensure environments can be spun up reliably and consistently anywhere.',
    works: [
      'Infrastructure as Code (IaC) using Terraform or Pulumi',
      'AWS, Google Cloud Platform (GCP), and Azure architecting',
      'Virtual Private Cloud (VPC) networking and security groups setup',
      'High-availability database configuration with automated backups',
      'Cost optimization audits and rightsizing of compute resources'
    ],
    benefits: ['Up to 40% reduction in cloud costs', 'Instant environment reproducibility', 'High availability and disaster recovery']
  },
  'container-orchestration': {
    title: 'Container Orchestration',
    icon: Settings,
    description: 'We modernize your applications by containerizing legacy components and orchestrating them through Kubernetes, allowing you to scale effortlessly during high-traffic intervals.',
    works: [
      'Dockerizing monolithic and microservice applications',
      'Deploying secure Kubernetes (EKS, GKE, AKS) clusters',
      'Implementing Helm charts and Kustomize manifests',
      'Setting up Istio or Linkerd Service Meshes',
      'Autoscaling configuration (HPA & Cluster Autoscaler)'
    ],
    benefits: ['Infinite horizontal scalability', 'Improved resource utilization', 'Self-healing workloads']
  },
  'e2e-ui-automation': {
    title: 'E2E UI Automation',
    icon: Activity,
    description: 'We protect your user experience by simulating real user interactions across browsers. Our E2E tests act as a safety net against critical UI bugs before they hit production.',
    works: [
      'Cypress or Playwright framework setup from scratch',
      'Integrating E2E tests into CI/CD pipelines',
      'Cross-browser and cross-device visual regression testing',
      'Custom custom commands and fixture management strategy',
      'Flakiness reduction and parallel execution optimization'
    ],
    benefits: ['Catch 90% of UI bugs before release', 'Faster manual QA cycles', 'Increased confidence in deployments']
  },
  'api-backend-testing': {
    title: 'API & Backend Testing',
    icon: Database,
    description: 'We validate your application from the inside-out. Our automated backend tests verify business logic, data boundaries, and third-party integrations independently of the UI layer.',
    works: [
      'REST and GraphQL API endpoint automation',
      'Contract testing using Pact',
      'Postman, Jest, and REST Assured test suites',
      'Database state manipulation and mocking',
      'Authentication and authorization flow testing'
    ],
    benefits: ['Robust microservice contracts', 'Early bug detection in development cycle', 'Data integrity assurance']
  },
  'performance-security': {
    title: 'Performance & Security',
    icon: Shield,
    description: 'We ensure your application remains blazing fast under extreme load and secure against malicious exploits. We integrate both checks continuously into your delivery process.',
    works: [
      'Load, stress, and spike testing using k6 or JMeter',
      'Application Penetration Testing and OWASP Top 10 mitigations',
      'SAST and DAST tool integration into CI pipelines',
      'Dependency vulnerability scanning',
      'Secret management and zero-trust policy enforcement'
    ],
    benefits: ['Avert downtime during traffic spikes', 'Protect sensitive user data', 'Maintain strict compliance standards']
  }
};

const ServiceDetail = () => {
  const { id } = useParams();
  const service = serviceData[id];

  if (!service) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl font-bold text-white mb-4">Service Not Found</h1>
        <p className="text-gray-400 mb-8 cursor-pointer">The service you are looking for does not exist.</p>
        <Link to="/services" className="px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-blue-600 transition-all">
          Back to Services
        </Link>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <div className="flex flex-col w-full overflow-hidden pb-24">
      {/* Header */}
      <section className="relative pt-32 pb-20 border-b border-white/5 bg-white dark:bg-surface/30">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <Link to="/services" className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors mb-8 font-medium">
            <ArrowLeft size={18} />
            Back to all services
          </Link>
          
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
            <div className="w-20 h-20 rounded-3xl glass-card flex items-center justify-center shrink-0 border-primary/30 shadow-[0_0_30px_rgba(59,130,246,0.2)]">
              <Icon className="text-primary" size={40} />
            </div>
            <div>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl font-bold mb-4 text-white"
              >
                {service.title}
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-xl text-gray-400 max-w-3xl leading-relaxed"
              >
                {service.description}
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-2xl font-bold mb-8 text-white"
            >
              What we do
            </motion.h2>
            <div className="flex flex-col gap-6">
              {service.works.map((work, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-6 border-l-4 border-l-primary flex items-start gap-4"
                >
                  <CheckCircle2 className="text-primary shrink-0 mt-1" size={24} />
                  <p className="text-gray-300 text-lg leading-relaxed">{work}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="glass-card flex flex-col p-8 sticky top-32"
             >
               <h3 className="text-xl font-bold text-white mb-6">Key Benefits</h3>
               <ul className="flex flex-col gap-4 mb-10">
                 {service.benefits.map((benefit, idx) => (
                   <li key={idx} className="flex items-start gap-3">
                     <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0 text-primary font-bold text-sm">
                       {idx + 1}
                     </span>
                     <span className="text-gray-300 mt-1">{benefit}</span>
                   </li>
                 ))}
               </ul>

               <div className="mt-auto pt-8 border-t border-white/10">
                 <p className="text-sm text-gray-400 mb-4">Ready to accelerate with this service?</p>
                 <Link to="/contact" className="w-full py-4 rounded-xl font-bold bg-primary text-white hover:bg-blue-600 transition-all shadow-lg shadow-primary/30 flex items-center justify-center">
                   Get Expert Consultation
                 </Link>
               </div>
             </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
