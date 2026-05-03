import PageLayout from '../components/PageLayout';
import ServiceCard from '../components/ServiceCard';
import { SERVICES } from '../constants';

export default function Services() {
  return (
    <PageLayout>
      <section className="container mx-auto px-6 text-center mb-20">
        <h1 className="text-5xl md:text-7xl font-black text-white mb-8 font-display">
          Capabilities & <span className="text-gradient">Solutions.</span>
        </h1>
        <p className="max-w-2xl mx-auto text-slate-400 text-lg">
          I provide a comprehensive suite of services ranging from high-performance engineering to growth marketing. If it lives on the web, I can build and scale it.
        </p>
      </section>

      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        {/* Process Section */}
        <div className="glass rounded-[40px] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/5 blur-[120px] rounded-full" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-16 font-display italic">My Workflow</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              {[
                { step: '01', title: 'Strategy', text: 'Defining goals, audience, and key metrics.' },
                { step: '02', title: 'Design', text: 'Crafting the visual identity and user experience.' },
                { step: '03', title: 'Build', text: 'Writing clean, scalable, and secure code.' },
                { step: '04', title: 'Launch', text: 'Optimizing for performance and growth.' },
              ].map((item) => (
                <div key={item.step}>
                  <div className="text-4xl font-black text-brand-primary/30 mb-6 font-display">{item.step}</div>
                  <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
