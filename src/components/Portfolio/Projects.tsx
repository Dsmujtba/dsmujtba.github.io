import { useState, useRef } from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { Badge } from "@/components/ui/badge";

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
    title: "End-to-End Batch & Streaming Pipeline",
    description: "Orchestrated real-time data ingestion using AWS Kinesis and Lambda, processing over 1M+ events/day into a curated S3 Data Lake.",
    techStack: ["AWS Glue", "Kinesis", "Lambda", "Terraform"],
    github: "https://github.com/Dsmujtba/end-to-end-batch-and-streaming-pipeline-on-aws",
    featured: true
  },
  {
    title: "Data Lakehouse Architecture",
    description: "Built a scalable Lakehouse using AWS Lake Formation and Apache Iceberg, reducing query latency by 40% for retail analytics.",
    techStack: ["AWS Lake Formation", "Apache Iceberg", "Athena", "Python"],
    github: "https://github.com/Dsmujtba/building-a-data-lakehouse-with-aws-lakeformation-and-apache-iceberg",
    featured: true
  },
  // ... keep your other projects here, but consider reducing description length for the grid
  {
    title: "Advanced Data Pipeline",
    description: "Scalable ML pipeline with automated data quality checks via Great Expectations.",
    techStack: ["Apache Spark", "Python", "ML Pipeline"],
    github: "https://github.com/Dsmujtba/building-an-advacnced-data-pipeline-with-data-quality-checks"
  },
  {
    title: "dbt Data Modeling",
    description: "Star Schema transformation layer on RDS PostgreSQL with rigorous testing.",
    techStack: ["dbt Core", "PostgreSQL", "SQL"],
    github: "https://github.com/Dsmujtba/data-modeling-with-dbt"
  },
  {
    title: "Terraform DataOps",
    description: "IaC implementation for secure AWS bastion host deployment.",
    techStack: ["Terraform", "AWS", "Security"],
    github: "https://github.com/Dsmujtba/terraform-bastion-host-dataops"
  },
  {
    title: "Spotify Analytics ETL",
    description: "Automated extraction and processing of Spotify API data for behavioral insights.",
    techStack: ["Python", "API", "ETL"],
    github: "https://github.com/Dsmujtba/batch-data-processing-from-spotify-api"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            Selected Works
          </h2>
          <p className="text-muted-foreground max-w-xl text-lg">
            Engineering scalable data systems and architectures.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(300px,auto)]">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`
                group relative overflow-hidden rounded-3xl bg-surface/50 border border-white/5 
                hover:border-primary/20 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5
                ${project.featured ? 'md:col-span-2 md:row-span-1' : 'md:col-span-1'}
              `}
            >
              {/* Abstract decorative gradient blob for visual interest */}
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-700" />
              
              <div className="relative h-full p-8 flex flex-col justify-between z-10">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-2">
                       {/* Tech Stack Tags - refined look */}
                      {project.techStack.slice(0, 3).map((t) => (
                        <span key={t} className="text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded-md bg-white/5 text-white/70 border border-white/5">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                      {project.liveDemo && <a href={project.liveDemo}><ExternalLink className="w-5 h-5 text-white hover:text-primary" /></a>}
                      <a href={project.github}><Github className="w-5 h-5 text-white hover:text-primary" /></a>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5 flex items-center text-sm font-medium text-primary/80 group-hover:text-primary cursor-pointer">
                  View Case Study <ArrowUpRight className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;