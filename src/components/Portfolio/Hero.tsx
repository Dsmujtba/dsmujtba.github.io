import { Github, Linkedin, ArrowDown } from 'lucide-react';

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-surface">
      
      {/* Aurora background shapes — softened */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/3 -left-1/3 w-2/3 h-2/3 bg-gradient-to-br from-primary/[0.04] to-transparent rounded-full blur-[120px] animate-float" />
        <div className="absolute -bottom-1/3 -right-1/3 w-2/3 h-2/3 bg-gradient-to-tl from-primary/[0.03] to-transparent rounded-full blur-[120px] animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-primary/[0.02] to-transparent rounded-full blur-[100px]" />
      </div>
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="animate-fade-in">
          <h1 className="text-hero font-bold text-text-primary mb-8 tracking-tight">
            Almujtba Suliman
          </h1>
          <p className="text-2xl md:text-[1.75rem] text-text-secondary mb-10 max-w-lg mx-auto leading-relaxed font-normal">
            Data Engineer crafting clarity from complexity
          </p>
          <p className="text-lg text-text-tertiary mb-16 max-w-2xl mx-auto leading-[1.8]">
            Passionate about transforming raw data into business value through robust pipelines, scalable architectures, and innovative solutions that accelerate downstream impact.
          </p>
          
          {/* Swapped: View Projects is now the primary solid CTA */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-20">
            <button 
              onClick={scrollToProjects}
              className="btn-primary magnetic group"
            >
              View Projects
              <ArrowDown className="ml-2 w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </button>
            <a 
              href="https://www.linkedin.com/in/almujtba-suliman"
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-hero magnetic group"
            >
              <Linkedin className="w-4 h-4 mr-2" />
              Connect on LinkedIn
            </a>
          </div>
          
          <div className="flex justify-center gap-8">
            <a 
              href="https://github.com/Dsmujtba" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-text-tertiary hover:text-primary transition-colors duration-300 magnetic group"
            >
              <Github className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
            </a>
            <a 
              href="mailto:almujtba.analyst98@gmail.com"
              className="text-text-tertiary hover:text-primary transition-colors duration-300 magnetic group"
            >
              <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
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