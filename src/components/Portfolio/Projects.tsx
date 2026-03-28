import { Github, ArrowUpRight } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  techStack: string[];
  image?: string;
  github: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    title: "End-to-End Batch & Streaming Pipeline",
    description: "A recommendation system on AWS featuring a batch pipeline for ML pre-processing and a low-latency streaming pipeline for real-time inference.",
    techStack: ["AWS Glue", "Kinesis", "Lambda", "Terraform"],
    image: "https://raw.githubusercontent.com/Dsmujtba/end-to-end-batch-and-streaming-pipeline-on-aws/main/images/de-c1w4-diagram-batch.drawio.png",
    github: "https://github.com/Dsmujtba/end-to-end-batch-and-streaming-pipeline-on-aws",
    featured: true
  },
  {
    title: "Data Lakehouse Architecture",
    description: "A Data Lakehouse implementing the medallion pattern via AWS Lake Formation and Apache Iceberg, managed with Terraform IaC.",
    techStack: ["AWS Lake Formation", "Apache Iceberg", "Athena", "Python"],
    image: "https://raw.githubusercontent.com/Dsmujtba/building-a-data-lakehouse-with-aws-lakeformation-and-apache-iceberg/main/images/Datalakehouse.png",
    github: "https://github.com/Dsmujtba/building-a-data-lakehouse-with-aws-lakeformation-and-apache-iceberg",
    featured: true
  },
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
    <section id="projects" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-section font-semibold mb-5 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            Selected Works
          </h2>
          <p className="text-text-secondary max-w-lg text-lg leading-relaxed">
            Engineering scalable data systems and architectures.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 auto-rows-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`
                group relative overflow-hidden rounded-[2rem] bg-surface/50 border border-white/[0.06] 
                hover:border-primary/15 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/[0.06]
                ${project.featured ? 'md:col-span-2' : 'md:col-span-1'}
                flex flex-col
              `}
            >
              {/* Abstract decorative gradient blob */}
              <div className="absolute -right-20 -top-20 w-72 h-72 bg-primary/[0.06] rounded-full blur-[80px] group-hover:bg-primary/[0.12] transition-all duration-700 pointer-events-none" />
              
              {/* Optional Project Image */}
              {project.image && (
                <div className="w-full h-64 md:h-72 overflow-hidden border-b border-white/[0.04] bg-surface-elevated flex items-center justify-center p-6">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 ease-in-out opacity-80 group-hover:opacity-100 mix-blend-screen"
                  />
                </div>
              )}

              <div className={`relative flex-1 p-10 flex flex-col justify-between z-10 ${!project.image && 'h-[320px]'}`}>
                <div>
                  <div className="flex justify-between items-start mb-5">
                    <div className="flex gap-2 flex-wrap">
                      {project.techStack.slice(0, 3).map((t) => (
                        <span key={t} className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-lg bg-white/[0.04] text-white/60 border border-white/[0.06]">
                          {t}
                        </span>
                      ))}
                    </div>
                    {/* Always-visible GitHub icon for discoverability */}
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-white/30 hover:text-primary transition-colors duration-300"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>

                  <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-text-secondary leading-[1.7]">
                    {project.description}
                  </p>
                </div>

                <a 
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-10 pt-6 border-t border-white/[0.06] flex items-center text-sm font-medium text-primary/70 group-hover:text-primary cursor-pointer transition-colors duration-300"
                >
                  View on GitHub <ArrowUpRight className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;