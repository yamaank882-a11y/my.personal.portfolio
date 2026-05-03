import { Link } from 'react-router-dom';
import { Rocket } from 'lucide-react';
import { SOCIAL_LINKS, NAV_LINKS } from '../constants';

export default function Footer() {
  return (
    <footer className="bg-nebula-900/50 border-t border-white/5 py-12 md:py-20 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-12">
          <div className="max-w-xs">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
                <Rocket className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold font-display tracking-tight text-white">Nebula</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              A high-end personal portfolio exploring the convergence of software engineering, digital marketing, and cybersecurity.
            </p>
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center text-slate-400 hover:text-brand-primary hover:border-brand-primary/50 transition-all"
                  aria-label={social.name}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-12 sm:gap-20">
            <div>
              <h3 className="text-white font-semibold mb-6">Navigation</h3>
              <ul className="space-y-4">
                {NAV_LINKS.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-slate-400 hover:text-brand-primary text-sm transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-6">Contact</h3>
              <ul className="space-y-4 text-sm text-slate-400">
                <li>Remote / Global</li>
                <li>bahadardeveloper@gmail.com</li>
                <li>Mon - Fri, 9am - 6pm</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} Nebula Portfolio. All rights reserved.
          </p>
          <p className="text-slate-500 text-xs">
            Designed & Built with <span className="text-brand-primary">♥</span> by Bahadar
          </p>
        </div>
      </div>
    </footer>
  );
}
