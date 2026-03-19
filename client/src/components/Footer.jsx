import { Terminal, Github, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#050505] pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -ml-[400px] w-[800px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <Terminal className="text-primary" size={24} />
              <span className="font-bold text-xl tracking-tighter text-white">
                Deploy<span className="text-gradient">ly</span>
              </span>
            </Link>
            <p className="text-gray-400 max-w-sm mb-6 leading-relaxed">
              Automate your workflows, scale your infrastructure, and deliver software faster with our premium DevOps and QA services.
            </p>
            <div className="flex gap-4">
              <span className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-white hover:border-primary/50 cursor-pointer transition-all">
                <Twitter size={18} />
              </span>
              <span className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-white hover:border-primary/50 cursor-pointer transition-all">
                <Github size={18} />
              </span>
              <span className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-white hover:border-primary/50 cursor-pointer transition-all">
                <Linkedin size={18} />
              </span>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="flex flex-col gap-3 text-sm text-gray-400">
              <li className="hover:text-primary cursor-pointer transition-colors">DevOps Automation</li>
              <li className="hover:text-primary cursor-pointer transition-colors">CI/CD Pipelines</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Cloud Infrastructure</li>
              <li className="hover:text-primary cursor-pointer transition-colors">QA Automation</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="flex flex-col gap-3 text-sm text-gray-400">
              <li className="hover:text-primary cursor-pointer"><Link to="/about">About Us</Link></li>
              <li className="hover:text-primary cursor-pointer">Careers</li>
              <li className="hover:text-primary cursor-pointer">Blog</li>
              <li className="hover:text-primary cursor-pointer"><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Deployly Inc. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
