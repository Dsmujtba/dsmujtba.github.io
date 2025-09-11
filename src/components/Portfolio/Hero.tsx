import { useState, useEffect } from 'react';
import { Github, Linkedin, ArrowDown } from 'lucide-react';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden aurora-bg">
      {/* Custom cursor */}
      <div 
        className="cursor"
        style={{ 
          left: mousePosition.x - 10, 
          top: mousePosition.y - 10 
        }}
      />
      <div 
        className="cursor-glow"
        style={{ 
          left: mousePosition.x - 100, 
          top: mousePosition.y - 100 
        }}
      />
      
      {/* Aurora background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-primary/3 to-transparent rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="fade-in">
          <h1 className="text-hero font-bold text-premium-primary mb-6 tracking-tight">
            Mujtaba Suliman
          </h1>
          <p className="text-xl text-premium-secondary mb-8 max-w-2xl mx-auto leading-relaxed">
            Data Engineer crafting clarity from complexity
          </p>
          <p className="text-lg text-premium-tertiary mb-12 max-w-3xl mx-auto leading-relaxed">
            Passionate about transforming raw data into actionable insights through robust pipelines, 
            scalable architectures, and innovative solutions that drive business intelligence forward.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button 
              onClick={scrollToProjects}
              className="btn-hero magnetic group"
            >
              View Projects
              <ArrowDown className="ml-2 w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </button>
            <a 
              href="https://linkedin.com/in/mujtabasuliman" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary magnetic group"
            >
              <Linkedin className="w-4 h-4 mr-2" />
              Connect on LinkedIn
            </a>
          </div>
          
          <div className="flex justify-center gap-6">
            <a 
              href="https://github.com/mujtabasuliman" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-premium-secondary hover:text-primary transition-colors magnetic group"
            >
              <Github className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </a>
            <a 
              href="mailto:mujtaba@example.com"
              className="text-premium-secondary hover:text-primary transition-colors magnetic group"
            >
              <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;