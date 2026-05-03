import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Send, MessageSquare } from 'lucide-react';
import PageLayout from '../components/PageLayout';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <PageLayout>
      <section className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 font-display">
              Let's <span className="text-gradient">Connect.</span>
            </h1>
            <p className="text-slate-400 text-lg mb-12 max-w-md">
              Have a project in mind or just want to chat? Reach out and I'll get back to you as soon as possible.
            </p>

            <div className="space-y-10">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-brand-primary group-hover:scale-110 transition-transform">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-slate-500 text-xs uppercase tracking-widest font-bold mb-1">Email</p>
                  <p className="text-white font-medium">bahadardeveloper@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-brand-primary group-hover:scale-110 transition-transform">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-slate-500 text-xs uppercase tracking-widest font-bold mb-1">Location</p>
                  <p className="text-white font-medium">Remote / Global</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-brand-primary group-hover:scale-110 transition-transform">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <p className="text-slate-500 text-xs uppercase tracking-widest font-bold mb-1">Response Time</p>
                  <p className="text-white font-medium">Within 24 hours</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-8 md:p-12 glass rounded-[40px]"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 tracking-wide uppercase">Full Name</label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 tracking-wide uppercase">Email Address</label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 tracking-wide uppercase">Message</label>
                <textarea
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="What's on your mind?"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className={`w-full py-5 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all ${
                  submitted
                    ? 'bg-emerald-500 text-white'
                    : 'bg-brand-primary text-white hover:translate-y-[-4px] shadow-[0_10px_25px_rgba(99,102,241,0.4)]'
                }`}
              >
                {submitted ? 'Message Sent!' : 'Send Message'} <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
