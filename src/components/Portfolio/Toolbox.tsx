import { Code, Database, Cloud, Award, ExternalLink } from 'lucide-react';
import { Badge } from "@/components/ui/badge";

const skills = [
  "Apache Iceberg", "AWS Lake Formation", "Python", "SQL", "Bash", "Linux", "dbt", "Data modeling", "CI/CD", 
  "PostgreSQL", "DuckDB", "Apache Spark", "AWS", "Terraform", "Docker"
];

const certifications = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "May 2025",
    credlyUrl: "https://www.credly.com/badges/16a7856d-082c-4d1c-bf92-4a6df78a0b01",
    verified: true
  },
  {
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google Career Certificates", 
    date: "2024",
    credlyUrl: "https://www.coursera.org/account/accomplishments/professional-cert/XHQE4G8KLTWE",
    verified: true
  },
  {
    title: "IBM Data Science Professional Certificate",
    issuer: "IBM",
    date: "2024",
    credlyUrl: "https://www.coursera.org/account/accomplishments/professional-cert/U7676KURLLCM",
    verified: true
  }
];

const Toolbox = () => {
  return (
    <section id="toolbox" className="py-24 border-y border-white/5 bg-surface/30 backdrop-blur-sm overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-12 flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <Code className="text-primary" />
          Technical Arsenal
        </h2>
        <span className="text-muted-foreground text-sm">Constantly expanding</span>
      </div>

      <div className="relative flex overflow-x-hidden group mb-24">
        {/* Gradient Masks for smooth fade out */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

        {/* The Marquee Track */}
        <div className="animate-marquee flex gap-8 whitespace-nowrap py-4">
          {[...skills, ...skills, ...skills].map((skill, i) => ( // Triple the list for smooth looping
            <div 
              key={i} 
              className="text-4xl font-bold text-white/5 transition-all duration-300 hover:text-primary/80 cursor-default"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-8">
          <Award className="text-primary" />
          <h2 className="text-2xl font-bold">Professional Certifications</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div 
              key={index}
              className="group relative bg-surface/50 border border-white/5 p-6 rounded-2xl hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Award className="w-6 h-6" />
                </div>
                {cert.verified && (
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                    Verified
                  </Badge>
                )}
              </div>
              
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors">
                {cert.title}
              </h3>
              
              <div className="flex justify-between items-end mt-4">
                <div>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                  <p className="text-xs text-white/40 mt-1">{cert.date}</p>
                </div>
                
                {cert.credlyUrl && (
                  <a 
                    href={cert.credlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/40 hover:text-primary transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Toolbox;