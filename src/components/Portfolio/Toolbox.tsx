import { useState, useEffect, useRef } from 'react';
import { Database, Cloud, Code, Workflow } from 'lucide-react';

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
  color: string;
}

const skillCategories: SkillCategory[] = [
  {
    title: "Data Processing & Orchestration",
    icon: <Workflow className="w-6 h-6" />,
    skills: ["Apache Spark", "Apache Kafka", "Apache Airflow", "dbt", "Prefect", "Luigi"],
    color: "from-blue-500/20 to-cyan-500/20"
  },
  {
    title: "Databases & Warehouses",
    icon: <Database className="w-6 h-6" />,
    skills: ["PostgreSQL", "MongoDB", "Snowflake", "BigQuery", "Redshift", "ClickHouse"],
    color: "from-green-500/20 to-emerald-500/20"
  },
  {
    title: "Cloud & Infrastructure",
    icon: <Cloud className="w-6 h-6" />,
    skills: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform"],
    color: "from-purple-500/20 to-violet-500/20"
  },
  {
    title: "Languages & Core Tools",
    icon: <Code className="w-6 h-6" />,
    skills: ["Python", "SQL", "Scala", "Git", "Linux", "Bash"],
    color: "from-orange-500/20 to-red-500/20"
  }
];

const SkillCard = ({ category, index }: { category: SkillCategory; index: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 300);
        }
      },
      { threshold: 0.3 }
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
      }`}
    >
      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center mb-6`}>
        <div className="text-primary">
          {category.icon}
        </div>
      </div>
      
      <h3 className="text-xl font-semibold text-premium-primary mb-6">
        {category.title}
      </h3>
      
      <div className="grid grid-cols-2 gap-3">
        {category.skills.map((skill, skillIndex) => (
          <div
            key={skill}
            className={`text-sm px-3 py-2 bg-surface-elevated text-premium-secondary rounded-lg border border-primary/10 hover:border-primary/30 hover:text-primary transition-all duration-300 text-center ${
              isVisible ? 'animate-fade-in' : ''
            }`}
            style={{ animationDelay: `${skillIndex * 100}ms` }}
          >
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
};

const Toolbox = () => {
  return (
    <section id="toolbox" className="py-20 px-6 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-title font-bold text-premium-primary mb-4">
            My Digital Toolbox
          </h2>
          <p className="text-premium-secondary max-w-2xl mx-auto">
            A comprehensive arsenal of technologies and tools I use to build 
            robust data systems and deliver exceptional results.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <SkillCard key={category.title} category={category} index={index} />
          ))}
        </div>
        
        {/* Additional Skills Section */}
        <div className="mt-16 text-center">
          <h3 className="text-lg font-medium text-premium-primary mb-6">
            Additional Expertise
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {["Machine Learning", "Data Visualization", "API Development", "Performance Optimization", "Data Governance", "DevOps"].map((skill) => (
              <span
                key={skill}
                className="text-sm px-4 py-2 bg-gradient-to-r from-surface to-surface-elevated text-premium-secondary rounded-full border border-primary/20 hover:border-primary/40 hover:text-primary transition-all duration-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Toolbox;