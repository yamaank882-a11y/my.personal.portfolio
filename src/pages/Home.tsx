import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Terminal, Globe, Shield } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import ProjectCard from '../components/ProjectCard';
import { PROJECTS } from '../constants';

export default function Home() {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="container mx-auto px-6 mb-32">
        <div className="relative bg-white/5 border border-white/10 rounded-[40px] p-10 md:p-20 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-primary/20 rounded-full blur-[100px]"></div>
          <div className="relative z-10 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-8 px-4 py-1 bg-brand-primary/10 border border-brand-primary/20 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase text-brand-primary"
            >
              Available for new projects
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-8xl font-bold font-display text-white mb-8 tracking-tighter leading-tight"
            >
              Software Engineer <br />
              <span className="text-gradient ">Full Stack Developer</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-2xl text-slate-400 text-lg md:text-xl mb-12 leading-relaxed"
            >
              Architecting scalable digital solutions and secure systems. Specialized in high-performance web applications and growth marketing strategies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-6"
            >
              <Link to="/projects" className="btn-primary">
                View Projects <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="btn-secondary">
                Contact Me
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Stats Grid - Inspired by the theme bottom bar */}
      <section className="container mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
             <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-6">Expertise Focus</h3>
             <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-medium">Frontend & UX</span>
                    <span className="text-xs text-brand-primary font-bold">95%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: '95%' }} transition={{ duration: 1 }} className="h-full bg-brand-primary" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-medium">Backend & API</span>
                    <span className="text-xs text-brand-secondary font-bold">88%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: '88%' }} transition={{ duration: 1 }} className="h-full bg-brand-secondary" />
                  </div>
                </div>
             </div>
          </div>
          
          <div className="bg-gradient-to-r from-brand-primary/10 to-brand-secondary/10 border border-white/10 rounded-3xl p-8 flex items-center justify-between">
            <div className="flex -space-x-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-nebula-950 bg-slate-800 overflow-hidden">
                  <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Client" className="w-full h-full object-cover grayscale" />
                </div>
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-nebula-950 bg-brand-primary flex items-center justify-center text-xs font-bold">+12</div>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Global Reach</p>
              <p className="text-2xl font-bold text-white">4.9/5.0</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Preview */}
      <section className="container mx-auto px-6 mb-32">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4 font-display italic">Selected Works</h2>
            <p className="text-slate-400">A showcase of recent digital products and prototypes.</p>
          </div>
          <Link to="/projects" className="hidden md:flex items-center gap-2 text-brand-primary font-bold hover:gap-3 transition-all">
            See all projects <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
