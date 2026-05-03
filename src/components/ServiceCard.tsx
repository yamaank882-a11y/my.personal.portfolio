import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon, ArrowRight } from 'lucide-react';

export interface ServiceCardProps {
  service: {
    title: string;
    description: string;
    icon: LucideIcon;
  };
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group p-8 glass rounded-3xl hover:border-brand-primary/30 transition-all flex flex-col justify-between"
    >
      <div>
        <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center mb-8 border border-brand-primary/20 group-hover:scale-110 transition-transform">
          <service.icon className="text-brand-primary w-7 h-7" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-4 font-display">
          {service.title}
        </h3>
        <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
          {service.description}
        </p>
      </div>
      
      <button className="mt-8 flex items-center gap-2 text-sm font-bold text-brand-primary uppercase tracking-widest group-hover:gap-3 transition-all">
        Learn More <ArrowRight size={16} />
      </button>
    </motion.div>
  );
};

export default ServiceCard;

