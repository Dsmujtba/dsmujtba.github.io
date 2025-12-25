import { useState, useEffect, useRef } from 'react';
import { Briefcase, MapPin, Calendar, ExternalLink } from 'lucide-react';

interface ExperienceItem {
  title: string;
  company: string;
  url?: string;
  location: string;
  period: string;
  current: boolean;
}

const experiences: ExperienceItem[] = [
  {
    title: "Master's Thesis - Data Science Project",
    company: "Mobyforall srl",
    url: "https://www.mobyforall.com/",
    location: "Turin, Italy",
    period: "April 2025 - December 2025",
    current: false
  },
  {
    title: "Data Engineer (Part-Time)",
    company: "LOKI srl",
    url: "https://www.lokisrl.eu/startup/",
    location: "Turin, Italy",
    period: "Sep 2025 - Present",
    current: true
  }
];

const ExperienceCard = ({ exp, index }: { exp: ExperienceItem; index: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 150);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className={`relative pl-8 pb-12 last:pb-0 transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
      }`}
    >
      {/* Timeline line */}
      <div className="absolute left-[7px] top-0 bottom-0 w-[2px] bg-border/50" />
      
      {/* Timeline dot */}
      <div className={`absolute left-0 top-2 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
        exp.current 
          ? 'bg-primary border-primary shadow-glow' 
          : 'bg-background border-border'
      }`} />

      <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-6 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-1">
              {exp.title}
            </h3>
            <div className="flex items-center gap-2 text-primary font-medium mb-2">
              <Briefcase className="w-4 h-4" />
              {exp.url ? (
                <a 
                  href={exp.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:underline flex items-center gap-1"
                >
                  {exp.company}
                  <ExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <span>{exp.company}</span>
              )}
            </div>
          </div>
          {exp.current && (
            <span className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20">
              Current
            </span>
          )}
        </div>
        
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-text-secondary">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4" />
            <span>{exp.location}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <span>{exp.period}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Experience
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            My journey in data engineering and analytics
          </p>
        </div>

        <div className="relative">
          {experiences.map((exp, index) => (
            <ExperienceCard key={`${exp.company}-${exp.period}`} exp={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
