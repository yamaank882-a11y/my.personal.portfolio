import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Github } from 'lucide-react';

export interface ProjectCardProps {
  project: {
    title: string;
    description: string;
    tech: string[];
    image: string;
    github: string;
    demo: string;
  };
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative glass rounded-3xl overflow-hidden"
    >
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-nebula-950 via-transparent to-transparent opacity-60" />
      </div>

      <div className="p-6 md:p-8">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tag) => (
            <span key={tag} className="text-[10px] uppercase tracking-wider font-bold text-brand-primary px-2 py-1 rounded-md glass">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-bold text-white mb-2 font-display group-hover:text-brand-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm mb-6 leading-relaxed">
          {project.description}
        </p>

        <div className="flex items-center gap-4">
          <a
            href={project.demo}
            className="flex items-center gap-2 text-sm font-semibold text-white hover:text-brand-primary transition-colors"
          >
            Live Site <ArrowUpRight size={16} />
          </a>
          <a
            href={project.github}
            className="flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors"
          >
            Source <Github size={16} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;

