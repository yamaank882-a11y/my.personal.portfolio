import { motion } from 'motion/react';
import PageLayout from '../components/PageLayout';
import { SKILLS } from '../constants';

export default function About() {
  return (
    <PageLayout>
      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 font-display">
              Building for the <br />
              <span className="text-gradient">Next-Gen Web.</span>
            </h1>
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
              <p>
                Hello! I'm Bahadar, a multidisciplinary developer and marketer. My journey began with a curiosity for how the internet works, which evolved into a professional pursuit of building robust software and helping brands scale.
              </p>
              <p>
                With a strong foundation in Full Stack development, I've spent the last few years mastering the React ecosystem and cloud architectures. My background in Digital Marketing gives me a unique advantage: I don't just build features; I build products that are optimized for user acquisition and retention.
              </p>
              <p>
                Currently, I'm deep-diving into Cybersecurity, focusing on ethical hacking and application security. I believe the future of development is not just about functionality, but about building trust through security.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square glass rounded-[40px] overflow-hidden p-4">
              <div className="w-full h-full rounded-[30px] bg-nebula-900 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800"
                  alt="Workspace"
                  className="w-full h-full object-cover opacity-80"
                />
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-primary/20 blur-3xl rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-secondary/20 blur-3xl rounded-full" />
          </motion.div>
        </div>

        {/* Skills Grid */}
        <div className="mb-32">
          <h2 className="text-3xl font-bold text-white mb-12 font-display text-center uppercase tracking-[0.2em]">Skill Matrix</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SKILLS.map((skill, i) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 glass rounded-3xl"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center mb-6 border border-brand-primary/20">
                  <skill.icon className="text-brand-primary w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">{skill.category}</h3>
                <ul className="space-y-3">
                  {skill.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-slate-400 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-primary/50" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto mb-32">
          <h2 className="text-3xl font-bold text-white mb-16 font-display">My Journey</h2>
          <div className="space-y-12">
            {[
              { year: '2024 - Present', title: 'Senior Developer & SEO Lead', company: 'Nebula Agency' },
              { year: '2022 - 2024', title: 'Full Stack Developer', company: 'TechFlow' },
              { year: '2020 - 2022', title: 'Digital Marketing Specialist', company: 'ClickGains' },
              { year: '2019', title: 'CS Graduate', company: 'University of Technology' },
            ].map((step, i) => (
              <div key={i} className="flex gap-8 group">
                <div className="w-32 flex-shrink-0 text-sm font-bold text-brand-primary pt-1 uppercase tracking-wider">{step.year}</div>
                <div className="relative">
                   <div className="w-px h-full bg-white/10 absolute left-0 top-0 group-last:h-0" />
                   <div className="w-4 h-4 rounded-full glass border-brand-primary/50 absolute -left-[7px] top-1 group-hover:scale-125 transition-transform" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-slate-400">{step.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
