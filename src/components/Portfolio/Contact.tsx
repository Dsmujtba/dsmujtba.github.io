import { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';

const contactLinks = [
  {
    name: "GitHub",
    icon: <Github className="w-6 h-6" />,
    url: "https://github.com/mujtabasuliman",
    description: "Explore my open source projects"
  },
  {
    name: "LinkedIn",
    icon: <Linkedin className="w-6 h-6" />,
    url: "https://linkedin.com/in/mujtabasuliman",
    description: "Let's connect professionally"
  },
  {
    name: "Email",
    icon: <Mail className="w-6 h-6" />,
    url: "mailto:mujtaba@example.com",
    description: "Drop me a message"
  }
];

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="contact" 
      className="py-20 px-6 bg-gradient-to-b from-transparent to-surface/30"
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className={`transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="mb-8">
            <MessageCircle className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="text-title font-bold text-premium-primary mb-4">
              Let's Connect
            </h2>
            <p className="text-lg text-premium-secondary max-w-2xl mx-auto leading-relaxed">
              I'm always excited to discuss data engineering challenges, explore new opportunities, 
              or collaborate on innovative projects. Let's build something amazing together.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {contactLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.url}
                target={link.url.startsWith('http') ? '_blank' : '_self'}
                rel={link.url.startsWith('http') ? 'noopener noreferrer' : ''}
                className={`card-premium p-8 magnetic group hover:scale-105 transition-all duration-500 ${
                  isVisible ? 'animate-fade-in' : ''
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:from-primary/30 group-hover:to-primary/20 transition-all duration-300">
                    <div className="text-primary group-hover:scale-110 transition-transform">
                      {link.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-premium-primary mb-2 group-hover:text-primary transition-colors">
                    {link.name}
                  </h3>
                  
                  <p className="text-premium-secondary text-sm group-hover:text-premium-primary transition-colors">
                    {link.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
          
          <div className="border-t border-primary/10 pt-8">
            <p className="text-premium-tertiary text-sm">
              Currently based in{" "}
              <span className="text-primary font-medium">Your Location</span> • 
              Available for{" "}
              <span className="text-primary font-medium">Full-time & Contract</span> opportunities
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;