import { useState, useEffect, useRef } from 'react';
import { ExternalLink, Github } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  techStack: string[];
  liveDemo?: string;
  github: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    title: "Real-time Analytics Pipeline",
    description: "Built a scalable data pipeline processing 1M+ events daily with real-time dashboards and alerting.",
    techStack: ["Apache Spark", "Kafka", "AWS S3", "PostgreSQL", "Docker", "Python"],
    liveDemo: "https://analytics-demo.example.com",
    github: "https://github.com/mujtabasuliman/analytics-pipeline",
    featured: true
  },
  {
    title: "ETL Data Warehouse",
    description: "Designed and implemented a modern data warehouse with automated ETL processes and data quality monitoring.",
    techStack: ["dbt", "Snowflake", "Airflow", "Python", "SQL", "Terraform"],
    liveDemo: "https://warehouse-demo.example.com",
    github: "https://github.com/mujtabasuliman/data-warehouse",
    featured: true
  },
  {
    title: "ML Data Platform",
    description: "Created a unified platform for ML model training and deployment with automated feature engineering.",
    techStack: ["MLflow", "Kubernetes", "FastAPI", "Python", "PostgreSQL", "Redis"],
    github: "https://github.com/mujtabasuliman/ml-platform"
  },
  {
    title: "Log Analytics System",
    description: "Built a centralized logging system with real-time analysis and anomaly detection capabilities.",
    techStack: ["Elasticsearch", "Logstash", "Kibana", "Python", "Docker", "AWS"],
    github: "https://github.com/mujtabasuliman/log-analytics"
  }
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 200);
        }
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className={`card-premium p-8 magnetic transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${project.featured ? 'ring-1 ring-primary/20' : ''}`}
    >
      {project.featured && (
        <div className="absolute -top-3 left-6">
          <span className="bg-primary text-background text-xs font-medium px-3 py-1 rounded-full">
            Featured
          </span>
        </div>
      )}
      
      <h3 className="text-xl font-semibold text-premium-primary mb-3">
        {project.title}
      </h3>
      
      <p className="text-premium-secondary mb-6 leading-relaxed">
        {project.description}
      </p>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="text-sm px-3 py-1 bg-surface-elevated text-premium-secondary rounded-full border border-primary/10 hover:border-primary/30 hover:text-primary transition-all duration-300"
          >
            {tech}
          </span>
        ))}
      </div>
      
      <div className="flex gap-4">
        {project.liveDemo && (
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-primary hover:text-primary-glow transition-colors group"
          >
            <ExternalLink className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
            Live Demo
          </a>
        )}
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-premium-secondary hover:text-primary transition-colors group"
        >
          <Github className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
          GitHub
        </a>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-title font-bold text-premium-primary mb-4">
            Selected Works
          </h2>
          <p className="text-premium-secondary max-w-2xl mx-auto">
            A showcase of data engineering projects that demonstrate my expertise in 
            building scalable, reliable, and efficient data systems.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;