import { useState, useEffect, useRef } from 'react';
import { Database, Cloud, Code, Workflow, Award, ExternalLink } from 'lucide-react';
import { Badge } from '../ui/badge';

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
}

interface Certification {
  title: string;
  issuer: string;
  date: string;
  credlyUrl?: string;
  verified: boolean;
}

const skillCategories: SkillCategory[] = [
  {
    title: "Data Engineering",
    icon: <Database className="w-5 h-5" />,
    skills: ["Apache Spark", "Apache Kafka", "Apache Airflow", "dbt", "Prefect", "Snowflake", "BigQuery", "Redshift"]
  },
  {
    title: "Cloud Platforms", 
    icon: <Cloud className="w-5 h-5" />,
    skills: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform", "CloudFormation"]
  },
  {
    title: "Programming",
    icon: <Code className="w-5 h-5" />,
    skills: ["Python", "SQL", "Scala", "R", "Git", "Linux", "Bash", "JavaScript"]
  },
  {
    title: "Analytics & ML",
    icon: <Workflow className="w-5 h-5" />,
    skills: ["Machine Learning", "Data Visualization", "Statistical Analysis", "Pandas", "Scikit-learn", "TensorFlow"]
  }
];

const certifications: Certification[] = [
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
    verified: true
  },
  {
    title: "IBM Data Science Professional Certificate",
    issuer: "IBM",
    date: "2024",
    verified: true
  }
];

const SkillCard = ({ category, index }: { category: SkillCategory; index: number }) => {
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
      className={`bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-6 transition-all duration-500 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <div className="text-primary">
            {category.icon}
          </div>
        </div>
        <h3 className="text-lg font-semibold text-foreground">
          {category.title}
        </h3>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill, skillIndex) => (
          <Badge
            key={skill}
            variant="secondary"
            className={`text-xs transition-all duration-300 hover:bg-primary/20 ${
              isVisible ? 'animate-fade-in' : ''
            }`}
            style={{ animationDelay: `${skillIndex * 50}ms` }}
          >
            {skill}
          </Badge>
        ))}
      </div>
    </div>
  );
};

const CertificationCard = ({ cert, index }: { cert: Certification; index: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 100);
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
      className={`bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-6 transition-all duration-500 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Award className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-foreground">{cert.title}</h3>
            {cert.verified && (
              <Badge variant="default" className="text-xs">
                Verified
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground text-sm mb-1">{cert.issuer}</p>
          <p className="text-muted-foreground text-xs">{cert.date}</p>
        </div>
        {cert.credlyUrl && (
          <a 
            href={cert.credlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>
    </div>
  );
};

const Toolbox = () => {
  return (
    <section id="toolbox" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Skills & Expertise
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Technologies and certifications that power my data engineering journey
          </p>
        </div>
        
        {/* Skills Section */}
        <div className="mb-16">
          <h3 className="text-xl font-semibold text-foreground mb-8 text-center">Technical Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories.map((category, index) => (
              <SkillCard key={category.title} category={category} index={index} />
            ))}
          </div>
        </div>

        {/* Certifications Section */}
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-8 text-center">Professional Certifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <CertificationCard key={cert.title} cert={cert} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Toolbox;