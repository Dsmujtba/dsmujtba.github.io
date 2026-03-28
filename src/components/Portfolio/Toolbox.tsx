import { Award, ExternalLink } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { 
  SiPython, 
  SiPostgresql, 
  SiApachespark, 
  SiDocker, 
  SiTerraform, 
  SiDbt, 
  SiGnubash, 
  SiLinux, 
  SiDuckdb,
  SiGithubactions,
} from 'react-icons/si';
import { TbRelationOneToMany } from 'react-icons/tb';
import { FaAws, FaDatabase } from 'react-icons/fa';

interface TechSkill {
  name: string;
  icon: JSX.Element;
  color: string;
}

const techSkills: TechSkill[] = [
  { name: "Python", icon: <SiPython />, color: "#3776AB" },
  { name: "SQL", icon: <FaDatabase />, color: "#4479A1" },
  { name: "Bash", icon: <SiGnubash />, color: "#4EAA25" },
  { name: "AWS", icon: <FaAws />, color: "#FF9900" },
  { name: "Docker", icon: <SiDocker />, color: "#2496ED" },
  { name: "Terraform", icon: <SiTerraform />, color: "#844FBA" },
  { name: "dbt", icon: <SiDbt />, color: "#FF694B" },
  { name: "Apache Spark", icon: <SiApachespark />, color: "#E25A1C" },
  { name: "PostgreSQL", icon: <SiPostgresql />, color: "#4169E1" },
  { name: "DuckDB", icon: <SiDuckdb />, color: "#FFF100" },
  { name: "Apache Iceberg", icon: <FaDatabase />, color: "#4FC3F7" },
  { name: "Lake Formation", icon: <FaAws />, color: "#FF9900" },
  { name: "Linux", icon: <SiLinux />, color: "#FCC624" },
  { name: "CI/CD", icon: <SiGithubactions />, color: "#2088FF" },
  { name: "Data Modeling", icon: <TbRelationOneToMany />, color: "#AB47BC" },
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
    <section id="toolbox" className="py-32 border-y border-white/[0.04] bg-surface/20 backdrop-blur-sm overflow-hidden relative">
      {/* Subtle background glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/[0.02] rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-section font-semibold mb-5 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            Technical Arsenal
          </h2>
          <p className="text-text-secondary text-lg leading-relaxed max-w-lg">
            The tools and technologies I use to build robust, scalable data systems.
          </p>
        </div>

        {/* Tech Skills Grid — Monochrome icons, brand color on hover */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-5 mb-28">
          {techSkills.map((skill) => (
            <div
              key={skill.name}
              className="group flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.04] hover:border-primary/20 hover:bg-white/[0.04] transition-all duration-500 hover:shadow-lg hover:shadow-primary/[0.04]"
            >
              <div 
                className="text-[2.5rem] transition-all duration-500 group-hover:scale-110 text-white/40 group-hover:text-current"
                style={{ '--tw-text-opacity': 1, color: undefined } as React.CSSProperties}
              >
                {/* Monochrome by default, brand color on hover via CSS variable */}
                <span 
                  className="block text-white/40 group-hover:text-[var(--brand-color)] transition-colors duration-500"
                  style={{ '--brand-color': skill.color } as React.CSSProperties}
                >
                  {skill.icon}
                </span>
              </div>
              <span className="text-xs font-medium text-text-tertiary group-hover:text-text-secondary transition-colors duration-300 text-center">
                {skill.name}
              </span>
            </div>
          ))}
        </div>

        {/* Certifications — with warm accent on the Award icon */}
        <div className="mb-5">
          <div className="flex items-center gap-3 mb-10">
            <Award className="text-warm w-6 h-6" />
            <h2 className="text-section font-semibold">Certifications</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {certifications.map((cert, index) => (
              <div 
                key={index}
                className="group relative bg-white/[0.02] border border-white/[0.04] p-8 rounded-2xl hover:border-warm/30 transition-all duration-500 hover:shadow-lg hover:shadow-warm/[0.06]"
              >
                <div className="flex justify-between items-start mb-5">
                  <div className="p-2.5 bg-warm/10 rounded-xl text-warm group-hover:bg-warm group-hover:text-background transition-colors duration-300">
                    <Award className="w-6 h-6" />
                  </div>
                  {cert.verified && (
                    <Badge variant="secondary" className="bg-warm/10 text-warm border-warm/20">
                      Verified
                    </Badge>
                  )}
                </div>
                
                <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-warm transition-colors duration-300">
                  {cert.title}
                </h3>
                
                <div className="flex justify-between items-end mt-5">
                  <div>
                    <p className="text-sm text-text-secondary">{cert.issuer}</p>
                    <p className="text-xs text-white/40 mt-1.5">{cert.date}</p>
                  </div>
                  
                  {cert.credlyUrl && (
                    <a 
                      href={cert.credlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/30 hover:text-warm transition-colors duration-300"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Toolbox;