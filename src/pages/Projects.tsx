import PageLayout from '../components/PageLayout';
import ProjectCard from '../components/ProjectCard';
import { PROJECTS } from '../constants';

export default function Projects() {
  return (
    <PageLayout>
      <section className="container mx-auto px-6 mb-20 text-center">
        <h1 className="text-5xl md:text-7xl font-black text-white mb-8 font-display">
          Signature <span className="text-gradient">Projects.</span>
        </h1>
        <p className="max-w-2xl mx-auto text-slate-400 text-lg">
          A collection of digital products, case studies, and playground experiments. Each project represents a unique challenge and solution.
        </p>
      </section>

      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
