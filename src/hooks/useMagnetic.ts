import { useEffect } from 'react';

export const useMagnetic = () => {
  useEffect(() => {
    const magneticElements = document.querySelectorAll('.magnetic');
    
    magneticElements.forEach((element) => {
      const el = element as HTMLElement;
      
      const handleMouseMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Calculate distance from center
        const deltaX = e.clientX - centerX;
        const deltaY = e.clientY - centerY;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        const hoverArea = 100; // Trigger radius
        
        if (distance < hoverArea) {
          const magneticForce = 0.3; // How "sticky" it feels
          const x = deltaX * magneticForce;
          const y = deltaY * magneticForce;
          
          el.style.transform = `translate(${x}px, ${y}px)`;
        } else {
           el.style.transform = `translate(0px, 0px)`;
        }
      };

      const handleMouseLeave = () => {
        el.style.transform = 'translate(0px, 0px)';
      };

      document.addEventListener('mousemove', handleMouseMove);
      // We attach to document for smoother approach, but reset on leave
      el.addEventListener('mouseleave', handleMouseLeave);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        el.removeEventListener('mouseleave', handleMouseLeave);
      };
    });
  }, []);
};