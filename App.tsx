import React, { useState, useEffect } from 'react';
import {
  Mail, Github, Linkedin, Menu, X,
  Code2, ShoppingBag, Database, Rocket, Briefcase, AppWindow
} from 'lucide-react';
import Hero from './components/Hero';
import About from './components/About';
import ProjectCard from './components/ProjectCard';
import Services from './components/Services';
import Expertise from './components/Expertise';
import Contact from './components/Contact';
import Education from './components/Education';
import Publications from './components/Publications';
import RevealOnScroll from './components/RevealOnScroll';
import { PROJECTS, EXPERIENCE, TECH_STACK, SOCIAL_LINKS } from './constants';

const skillIcons = [Code2, Database, ShoppingBag, AppWindow, Rocket];
const projectFilters = ['All Work', 'E-commerce', 'Web Application'] as const;

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<(typeof projectFilters)[number]>('All Work');

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    setMounted(true);
    const timeout = setTimeout(() => window.scrollTo(0, 0), 50);
    return () => clearTimeout(timeout);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setIsMobileMenuOpen(false);
    }
  };

  if (!mounted) return <div className="bg-black h-screen w-full" />;

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Experience', id: 'experience' },
    { label: 'Expertise', id: 'expertise' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Services', id: 'services' },
    { label: 'Education', id: 'education' },
    { label: 'Contact', id: 'contact' }
  ];

  const visibleProjects =
    projectFilter === 'All Work'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === projectFilter);

  return (
    <div className="min-h-screen bg-black text-neutral-200 font-sans relative">
      {/* Background grid (subtle, existing brand motif) */}
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none z-0" aria-hidden="true" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 border-b border-neutral-800 bg-black/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => scrollTo('home')}
              className="flex items-center gap-2.5 text-left"
              aria-label="Back to top"
            >
              <span className="w-8 h-8 bg-emerald-500 text-black font-bold text-sm flex items-center justify-center shrink-0">
                GR
              </span>
              <span className="leading-tight">
                <span className="block font-bold tracking-wide text-white text-sm">Guru Maheswar Reddy</span>
                <span className="block text-[11px] text-neutral-500 font-mono">Full Stack Developer · Shopify Developer</span>
              </span>
            </button>

            <div className="hidden lg:block">
              <div className="flex items-center space-x-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className={`px-3 py-2 text-sm font-medium transition-colors ${
                      activeSection === item.id
                        ? 'text-white border-b-2 border-emerald-500'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-neutral-300 hover:text-white p-2"
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden bg-black border-b border-neutral-800 absolute w-full left-0 top-16 shadow-2xl">
            <div className="px-3 py-3 space-y-1 flex flex-col">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`text-left px-3 py-3 text-sm font-medium border-l-2 transition-colors ${
                    activeSection === item.id
                      ? 'border-emerald-500 text-white bg-white/5'
                      : 'border-transparent text-neutral-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <main className="relative z-10 pt-16">
        {/* Hero */}
        <section id="home" className="min-h-[88vh] flex items-center border-b border-neutral-900 py-14 lg:py-20">
          <Hero onNavigate={scrollTo} />
        </section>

        {/* About */}
        <section id="about" className="py-16 lg:py-20 border-b border-neutral-900 bg-neutral-950/30">
          <About />
        </section>

        {/* Experience */}
        <section id="experience" className="py-16 lg:py-20 border-b border-neutral-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight flex items-center gap-3">
                <Briefcase className="w-7 h-7 text-emerald-500" />
                Professional Experience
              </h2>
              <p className="text-neutral-500 mt-2 max-w-2xl">
                Full-stack development, ERP and business applications, Shopify
                e-commerce and production deployments — April 2024 to the present.
              </p>
            </RevealOnScroll>

            <div className="relative border-l border-neutral-800 ml-2 mt-12 space-y-12">
              {EXPERIENCE.map((job, index) => (
                <RevealOnScroll key={job.company} delay={index * 120}>
                  <article className="pl-8 relative group">
                    <div className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 bg-black border-2 border-neutral-600 group-hover:border-emerald-500 transition-colors" />
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                      <div>
                        <h3 className="text-xl font-bold text-white">{job.role}</h3>
                        <p className="text-emerald-500 font-medium mt-0.5">{job.company}</p>
                      </div>
                      <span className="text-xs font-mono text-neutral-300 border border-neutral-800 bg-neutral-950 px-2.5 py-1.5 shrink-0">
                        {job.period}
                      </span>
                    </div>

                    {job.summary && (
                      <p className="text-neutral-300 leading-relaxed mt-3 text-sm md:text-[15px] max-w-3xl">
                        {job.summary}
                      </p>
                    )}

                    {job.highlight && (
                      <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 border border-emerald-500/40 bg-emerald-500/5 px-5 py-4 max-w-3xl">
                        <span className="text-4xl md:text-5xl font-bold text-emerald-400 leading-none shrink-0">
                          {job.highlight.value}
                        </span>
                        <span>
                          <span className="block text-white font-semibold text-sm md:text-base">
                            {job.highlight.label}
                          </span>
                          <span className="block text-neutral-500 text-xs mt-1 leading-relaxed">
                            {job.highlight.note}
                          </span>
                        </span>
                      </div>
                    )}

                    {job.groups ? (
                      <div className="mt-6 space-y-6 max-w-4xl">
                        {job.groups.map((group) => (
                          <div key={group.title}>
                            <h4 className="text-white font-semibold text-sm md:text-[15px] flex items-center gap-2">
                              <span className="w-1.5 h-1.5 bg-emerald-500 shrink-0" />
                              {group.title}
                            </h4>
                            <ul className="list-disc ml-6 mt-2 space-y-1.5 marker:text-neutral-600 md:columns-2 md:gap-10">
                              {group.items.map((item, i) => (
                                <li key={i} className="text-neutral-400 leading-relaxed text-sm break-inside-avoid">
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <ul className="list-disc ml-5 space-y-1.5 mt-4 marker:text-neutral-600">
                        {job.description.map((desc, i) => (
                          <li key={i} className="text-neutral-400 leading-relaxed text-sm md:text-[15px]">
                            {desc}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="flex flex-wrap gap-2 mt-5">
                      {job.stack.map((tech) => (
                        <span key={tech} className="text-[11px] font-mono border border-neutral-800 bg-neutral-950 px-2 py-1 text-neutral-400">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Expertise */}
        <section id="expertise" className="py-16 lg:py-20 border-b border-neutral-900">
          <Expertise />
        </section>

        {/* Skills */}
        <section id="skills" className="py-16 lg:py-20 border-b border-neutral-900 bg-neutral-950/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight flex items-center gap-3">
                <Code2 className="w-7 h-7 text-emerald-500" />
                Technical Skills
              </h2>
              <p className="text-neutral-500 mt-2 max-w-2xl">
                Technologies I use in professional client work — e-commerce stores,
                WordPress websites, custom web applications and deployment.
              </p>
            </RevealOnScroll>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
              {TECH_STACK.map((stack, idx) => {
                const Icon = skillIcons[idx] ?? Code2;
                return (
                  <RevealOnScroll key={stack.category} delay={idx * 80} className="h-full">
                    <div className="h-full border border-neutral-800 bg-black/60 p-6 hover:border-emerald-500/40 transition-colors">
                      <div className="flex items-center gap-3 mb-4">
                        <Icon className="w-5 h-5 text-emerald-500 shrink-0" />
                        <h3 className="text-white font-semibold">{stack.category}</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {stack.skills.map((skill) => (
                          <span key={skill} className="text-xs text-neutral-300 bg-neutral-900 px-2.5 py-1.5 border border-neutral-800 font-mono">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-16 lg:py-20 border-b border-neutral-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Featured Projects</h2>
              <p className="text-neutral-500 mt-2 max-w-2xl">
                Selected e-commerce and web application work from my professional
                experience at The Website Makers and Arshith Fresh India Pvt. Ltd.
                These are client projects I contributed to as a developer.
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={100}>
              <div className="flex flex-wrap gap-2 mt-8" role="group" aria-label="Filter projects by category">
                {projectFilters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setProjectFilter(filter)}
                    aria-pressed={projectFilter === filter}
                    className={`px-4 py-2 text-sm font-medium border transition-colors ${
                      projectFilter === filter
                        ? 'bg-white text-black border-white'
                        : 'border-neutral-700 text-neutral-300 hover:border-neutral-500 hover:text-white'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </RevealOnScroll>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              {visibleProjects.map((project, index) => (
                <RevealOnScroll key={project.id} delay={(index % 3) * 100} className="h-full">
                  <ProjectCard project={project} />
                </RevealOnScroll>
              ))}
            </div>

            {visibleProjects.length === 0 && (
              <p className="text-neutral-500 text-sm mt-8">No projects in this category yet.</p>
            )}
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-16 lg:py-20 border-b border-neutral-900 bg-neutral-950/30">
          <Services />
        </section>

        {/* Education */}
        <section id="education" className="py-16 lg:py-20 border-b border-neutral-900">
          <RevealOnScroll>
            <Education />
          </RevealOnScroll>
        </section>

        {/* Publications */}
        <section id="publications" className="py-16 lg:py-20 border-b border-neutral-900 bg-neutral-950/30">
          <RevealOnScroll>
            <Publications />
          </RevealOnScroll>
        </section>

        {/* Contact */}
        <section id="contact" className="py-16 lg:py-20 border-b border-neutral-900">
          <Contact />
        </section>

        {/* Footer */}
        <footer className="py-10 bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
            <div>
              <p className="font-bold text-white">Guru Maheswar Reddy</p>
              <p className="text-xs text-neutral-500 font-mono mt-1">
                Full Stack Developer · Web Application Developer · Shopify Developer · DevOps &amp; Deployment
              </p>
              <p className="text-xs text-neutral-600 mt-1">
                © {new Date().getFullYear()} Guru Maheswar Reddy. Built with React, Vite and Tailwind CSS.
              </p>
            </div>

            <div className="flex items-center gap-6">
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"
                 className="text-neutral-500 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"
                 className="text-neutral-500 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href={`mailto:${SOCIAL_LINKS.email}`} aria-label="Send email"
                 className="text-neutral-500 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
