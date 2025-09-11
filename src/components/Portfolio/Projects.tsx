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
    title: "End-to-End Batch & Streaming Pipeline on AWS",
    description: "Implementation of an end-to-end batch and streaming pipeline using AWS Glue, Kinesis, Lambda, and S3 for a recommendation system.",
    techStack: ["AWS Glue", "Kinesis", "Lambda", "S3", "HCL", "Terraform"],
    github: "https://github.com/Dsmujtba/end-to-end-batch-and-streaming-pipeline-on-aws",
    featured: true
  },
  {
    title: "Data Lakehouse with AWS Lake Formation",
    description: "End-to-end AWS data lakehouse implementation with S3, Glue, RDS, Athena, Lake Formation and Apache Iceberg for retail analytics.",
    techStack: ["AWS Lake Formation", "Apache Iceberg", "S3", "Glue", "Athena", "Terraform", "Python"],
    github: "https://github.com/Dsmujtba/building-a-data-lakehouse-with-aws-lakeformation-and-apache-iceberg",
    featured: true
  },
  {
    title: "Advanced Data Pipeline with Quality Checks",
    description: "End-to-end scalable data pipeline for continuous ML model training with robust data quality validation and dynamic Apache Spark processing.",
    techStack: ["Apache Spark", "Python", "Data Quality", "ML Pipeline", "AWS"],
    github: "https://github.com/Dsmujtba/building-an-advacnced-data-pipeline-with-data-quality-checks"
  },
  {
    title: "Data Modeling with dbt",
    description: "Implemented Star Schema & OBT data models using dbt Core on AWS RDS PostgreSQL, focusing on transformation and data quality testing.",
    techStack: ["dbt Core", "PostgreSQL", "AWS RDS", "SQL", "Data Modeling"],
    github: "https://github.com/Dsmujtba/data-modeling-with-dbt"
  },
  {
    title: "Terraform DataOps Infrastructure",
    description: "DataOps and Infrastructure as Code demonstration using Terraform to automate secure AWS environment deployment with bastion host.",
    techStack: ["Terraform", "AWS", "DataOps", "Infrastructure as Code", "Security"],
    github: "https://github.com/Dsmujtba/terraform-bastion-host-dataops"
  },
  {
    title: "Spotify API Data Processing Pipeline",
    description: "Batch data processing pipeline designed to extract, process, and store data from Spotify API for marketing analytics insights.",
    techStack: ["Python", "Spotify API", "ETL", "Data Processing", "AWS"],
    github: "https://github.com/Dsmujtba/batch-data-processing-from-spotify-api"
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