import { Code2, Smartphone, Megaphone, ShieldCheck, Github, Linkedin, Twitter, Mail } from 'lucide-react';

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
];

export const SKILLS = [
  {
    category: 'Frontend',
    icon: Code2,
    items: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Next.js'],
  },
  {
    category: 'Backend',
    icon: Smartphone,
    items: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'REST APIs'],
  },
  {
    category: 'Digital Marketing',
    icon: Megaphone,
    items: ['SEO Optimization', 'Google Ads', 'Content Strategy', 'Social Media Analytics'],
  },
  {
    category: 'Cybersecurity',
    icon: ShieldCheck,
    items: ['Ethical Hacking (Learning)', 'Network Security', 'OWASP Top 10', 'IAM'],
  },
];

export const SERVICES = [
  {
    id: 'web-dev',
    title: 'Web Development',
    description: 'Crafting high-performance, responsive websites using modern frameworks like React and Next.js.',
    icon: Code2,
  },
  {
    id: 'full-stack',
    title: 'Full Stack App Development',
    description: 'Building end-to-end scalable applications with robust backend architectures and intuitive frontends.',
    icon: Smartphone,
  },
  {
    id: 'marketing',
    title: 'Digital Marketing',
    description: 'Data-driven SEO and advertising strategies designed to increase reach and conversion rates.',
    icon: Megaphone,
  },
  {
    id: 'cyber',
    title: 'Cybersecurity Consulting',
    description: 'Specialized security assessments and implementation of zero-trust architectures for modern businesses.',
    icon: ShieldCheck,
  },
];

export const PROJECTS = [
  {
    id: 1,
    title: 'Nebula Dashboard',
    description: 'A dark-themed analytics dashboard with real-time data visualization and glassmorphism UI.',
    tech: ['React', 'D3.js', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1551288049-bbda38a10ad5?auto=format&fit=crop&q=80&w=800',
    github: '#',
    demo: '#',
  },
  {
    id: 2,
    title: 'SecureGate Auth',
    description: 'Implementing a robust OAuth2 and JWT-based authentication service for enterprise internal tools.',
    tech: ['Node.js', 'Redis', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
    github: '#',
    demo: '#',
  },
  {
    id: 3,
    title: 'GrowthEngine SEO',
    description: 'An AI-powered SEO keyword research and optimization tool for content creators.',
    tech: ['Python', 'React', 'Gemini AI'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    github: '#',
    demo: '#',
  },
];

export const SOCIAL_LINKS = [
  { name: 'GitHub', icon: Github, url: 'https://github.com' },
  { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com' },
  { name: 'Twitter', icon: Twitter, url: 'https://twitter.com' },
  { name: 'Email', icon: Mail, url: 'mailto:bahadardeveloper@gmail.com' },
];
