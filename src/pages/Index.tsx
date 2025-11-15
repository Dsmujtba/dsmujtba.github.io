import Hero from "@/components/Portfolio/Hero";
import Projects from "@/components/Portfolio/Projects";
import Experience from "@/components/Portfolio/Experience";
import Toolbox from "@/components/Portfolio/Toolbox";
import Contact from "@/components/Portfolio/Contact";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    // Add magnetic effect to all elements with magnetic class
    const magneticElements = document.querySelectorAll('.magnetic');
    
    magneticElements.forEach((element) => {
      const el = element as HTMLElement;
      
      const handleMouseMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const deltaX = e.clientX - centerX;
        const deltaY = e.clientY - centerY;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        
        if (distance < 100) {
          const magneticForce = (100 - distance) / 100;
          const moveX = deltaX * 0.2 * magneticForce;
          const moveY = deltaY * 0.2 * magneticForce;
          
          el.style.transform = `translate(${moveX}px, ${moveY}px)`;
        }
      };

      const handleMouseLeave = () => {
        el.style.transform = 'translate(0px, 0px)';
      };

      el.addEventListener('mousemove', handleMouseMove);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    // Cleanup
    return () => {
      magneticElements.forEach((element) => {
        const el = element as HTMLElement;
        el.removeEventListener('mousemove', () => {});
        el.removeEventListener('mouseleave', () => {});
      });
    };
  }, []);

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
