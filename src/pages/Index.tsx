import Hero from "@/components/Portfolio/Hero";
import Projects from "@/components/Portfolio/Projects";
import Experience from "@/components/Portfolio/Experience";
import Toolbox from "@/components/Portfolio/Toolbox";
import Contact from "@/components/Portfolio/Contact";
import { useMagnetic } from "@/hooks/useMagnetic";

const Index = () => {
  useMagnetic();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Hero />
      <Projects />
      <Experience />
      <Toolbox />
      <Contact />
      
      {/* Scroll indicator */}
      <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50 hidden lg:block">
        <div className="flex flex-col space-y-3">
          {['hero', 'projects', 'experience', 'toolbox', 'contact'].map((section, index) => (
            <button
              key={section}
              onClick={() => document.getElementById(section === 'hero' ? 'root' : section)?.scrollIntoView({ behavior: 'smooth' })}
              className="w-2 h-8 bg-primary/20 hover:bg-primary/50 rounded-full transition-all duration-300"
              aria-label={`Scroll to ${section}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Index;
