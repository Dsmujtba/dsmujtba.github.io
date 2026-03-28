import { useState, useEffect } from 'react';
import Hero from "@/components/Portfolio/Hero";
import Projects from "@/components/Portfolio/Projects";
import Experience from "@/components/Portfolio/Experience";
import Toolbox from "@/components/Portfolio/Toolbox";
import Contact from "@/components/Portfolio/Contact";
import { useMagnetic } from "@/hooks/useMagnetic";

const sections = ['hero', 'projects', 'experience', 'toolbox', 'contact'];

const Index = () => {
  useMagnetic();
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach((section) => {
      const el = section === 'hero' ? document.getElementById('root') : document.getElementById(section);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(section);
          }
        },
        { threshold: 0.3 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Hero />
      <Projects />
      <Experience />
      <Toolbox />
      <Contact />
      
      {/* Active-state scroll indicator — highlights current section */}
      <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50 hidden lg:block">
        <div className="flex flex-col space-y-4">
          {sections.map((section) => (
            <button
              key={section}
              onClick={() => document.getElementById(section === 'hero' ? 'root' : section)?.scrollIntoView({ behavior: 'smooth' })}
              className={`rounded-full transition-all duration-500 ${
                activeSection === section 
                  ? 'w-1.5 h-8 bg-primary shadow-glow' 
                  : 'w-1.5 h-6 bg-white/10 hover:bg-white/25 hover:h-8'
              }`}
              aria-label={`Scroll to ${section}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Index;
