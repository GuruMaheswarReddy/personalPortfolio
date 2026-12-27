import { useEffect, useState } from 'react';
import {
  ArrowDownRight, ArrowUpRight, BriefcaseBusiness, Check, ChevronRight,
  Code2, Database, Github, GitBranch, Globe2, Linkedin, Mail, Menu,
  MonitorCog, Rocket, Server, ShieldCheck, Workflow, X, Zap,
} from 'lucide-react';
import { EDUCATION, EXPERIENCE, PROJECTS, SOCIAL_LINKS, TECH_STACK } from './constants';

const IconMap = [Code2, Server, Database, MonitorCog, Workflow];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navigate = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setActive(id);
    setMenuOpen(false);
  };
  const nav = [ ['About', 'about'], ['Experience', 'experience'], ['Projects', 'projects'], ['Skills', 'skills'], ['Contact', 'contact'] ];

  return <div className="site-shell">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="topbar">
      <div className="nav-wrap">
        <a className="brand" href="#home" aria-label="Guru Maheswar Reddy, home">
          <span className="brand-mark">GR</span><span><strong>Guru Maheswar Reddy</strong><small>FULL STACK · PRODUCTION ENGINEERING</small></span>
        </a>
        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          {nav.map(([label, id]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={(e) => { e.preventDefault(); navigate(id); }}>{label}</a>)}
          <a className="nav-cta" href={`mailto:${SOCIAL_LINKS.email}`}>Let’s talk <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
    </header>

    <main id="main">
      <section id="home" className={`hero section-wrap ${visible ? 'entered' : ''}`}>
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> PORTFOLIO · INDIA <span className="eyebrow-line" /></p>
          <h1>Guru Maheswar<br /><span className="accent">Reddy.</span></h1>
          <p className="hero-role">Full Stack Developer <i>|</i> Production Deployment Engineer</p>
          <p className="hero-desc">I develop responsive web applications and support production systems—from React and TypeScript interfaces to Node.js APIs, database setup, integrations, and releases.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects" onClick={(e) => { e.preventDefault(); navigate('projects'); }}>Explore my work <ArrowDownRight size={17} /></a><a className="button button-quiet" href={`mailto:${SOCIAL_LINKS.email}`}>Get in touch <ArrowUpRight size={16} /></a></div>
          <div className="hero-links"><a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a><a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a><a href={`mailto:${SOCIAL_LINKS.email}`}><Mail size={16} /> Email</a></div>
        </div>
        <div className="hero-visual">
          <div className="profile-card"><img src="/photo.jpeg" alt="Guru Maheswar Reddy" /><div className="profile-caption"><span>GURU MAHESWAR REDDY</span><span>INDIA · SOFTWARE & SYSTEMS</span></div></div>
          <div className="stack-panel"><h2>Full-stack delivery</h2><div className="stack-steps"><div className="stack-step"><span className="stack-node" aria-hidden="true">01</span><div><strong>Interfaces</strong><small>React · TypeScript</small></div></div><div className="stack-step"><span className="stack-node" aria-hidden="true">02</span><div><strong>APIs</strong><small>Node.js · REST</small></div></div><div className="stack-step"><span className="stack-node" aria-hidden="true">03</span><div><strong>Data</strong><small>MySQL · integrations</small></div></div></div></div>
        </div>
        <div className="hero-bottom"><span>WEB APPLICATIONS · BUSINESS SYSTEMS · PRODUCTION</span><span>SCROLL TO EXPLORE <ChevronRight size={14} className="rotate-down" /></span></div>
      </section>

      <section className="proof-strip" aria-label="Professional focus"><div className="proof-inner"><div><strong>200<span>+</span></strong><span>production deployments<br />contributed to at team scale</span></div><div><strong>Full</strong><span>stack delivery across<br />frontend, API and data</span></div><div><strong>Live</strong><span>systems supported through<br />release and troubleshooting</span></div><div className="proof-note"><ShieldCheck size={19} /><span>Hands-on delivery with care for<br />stability, security and continuity</span></div></div></section>

      <section id="about" className="content-section section-wrap">
        <div className="section-heading"><p className="eyebrow">01 — HOW I WORK</p><h2>Engineering that<br /><span className="accent">holds up in production.</span></h2></div>
        <div className="about-layout"><div className="about-lede"><p>I work across the full product path: translating requirements into responsive interfaces, connecting application logic to data and services, then helping the release run reliably in production.</p><p>At The Website Makers, my responsibilities span business applications and production operations. Earlier, at Arshith Fresh India Pvt. Ltd., I worked on Shopify and e-commerce development.</p><div className="about-signature"><span className="signature-line" /> <span>Practical delivery, clear ownership, steady follow-through.</span></div></div><div className="capability-list">
          {[[Code2, 'Application development', 'React, TypeScript, Node.js, Express and REST integrations.'], [Database, 'Data & business systems', 'MySQL, database configuration, ERP, CRM and LMS workflows.'], [Server, 'Production operations', 'Deployments, environment configuration, domains, DNS, SSL and incident troubleshooting.'], [Zap, 'Integrations & delivery', 'Payments, shipping, SMTP, CI/CD, release updates, rollbacks and migrations.']].map(([Icon, title, desc]) => { const I = Icon as typeof Code2; return <article className="capability" key={title as string}><I size={19} /><div><h3>{title as string}</h3><p>{desc as string}</p></div><ArrowUpRight size={16} className="cap-arrow" /></article>; })}
        </div></div>
      </section>

      <section id="experience" className="content-section experience-section"><div className="section-wrap"><div className="section-heading split-heading"><div><p className="eyebrow">02 — EXPERIENCE</p><h2>Built through<br /><span className="accent">real responsibility.</span></h2></div><p className="heading-aside">A clear record of roles, scope, and the work I’ve contributed to across development and production.</p></div><div className="timeline">{EXPERIENCE.map((job, i) => <article className="timeline-item" key={job.company}><div className="timeline-rail"><span className="timeline-dot">0{i + 1}</span></div><div className="timeline-main"><div className="job-top"><div><p className="job-period">{job.period}</p><h3>{job.role}</h3><p className="company">{job.company}</p></div><span className="job-badge">{i === 0 ? 'CURRENT ROLE' : 'PREVIOUS ROLE'}</span></div><p className="job-summary">{job.summary}</p>{i === 0 ? <><div className="responsibility-grid">{['Develop responsive React and TypeScript interfaces', 'Build Node.js and Express APIs; integrate MySQL data', 'Manage production deployments and hosting environments', 'Configure CI/CD, variables, domains, DNS and SSL', 'Troubleshoot build, runtime, database and release issues', 'Support updates, rollbacks, migrations, SMTP and email'].map(x => <p key={x}><Check size={15} />{x}</p>)}</div><div className="team-proof"><span className="team-number">200+</span><div><strong>Production websites & applications</strong><p>Contributed to the team’s deployment and operations programme on Hostinger; this is a company-wide figure, not an individual project count.</p></div></div></> : <div className="responsibility-grid">{['Shopify store development and configuration', 'Liquid theme and custom section work', 'Responsive storefront updates and UI improvements', 'Product, collection and third-party app support'].map(x => <p key={x}><Check size={15} />{x}</p>)}</div>}<div className="tag-row">{job.stack.map(x => <span key={x}>{x}</span>)}</div></div></article>)}</div></div></section>

      <section className="workflow-section"><div className="section-wrap"><div className="section-heading split-heading"><div><p className="eyebrow">03 — DELIVERY</p><h2>From first commit<br /><span className="accent">to stable release.</span></h2></div><p className="heading-aside">A production workflow built around visibility, careful configuration, and support after launch.</p></div><div className="workflow"><div className="workflow-line" />{[[GitBranch,'01','Source','Manage repositories and keep changes reviewable.'],[Code2,'02','Build','Check app behavior, dependencies and environment needs.'],[MonitorCog,'03','Configure','Set runtime, database, secrets, domains and integrations.'],[Rocket,'04','Deploy','Ship through CI/CD or the hosting platform and verify service health.'],[ShieldCheck,'05','Maintain','Monitor, troubleshoot, update, roll back or migrate when needed.']].map(([Icon, num, title, desc])=>{const I=Icon as typeof Code2;return <article className="workflow-step" key={num as string}><span className="workflow-icon"><I size={19}/></span><span className="workflow-num">{num as string}</span><h3>{title as string}</h3><p>{desc as string}</p></article>})}</div><p className="workflow-caption"><span className="status-dot" /> Release discipline for real users and live systems.</p></div></section>

      <section id="projects" className="content-section section-wrap"><div className="section-heading split-heading"><div><p className="eyebrow">04 — SELECTED CONTRIBUTIONS</p><h2>Useful work.<br /><span className="accent">Clear contributions.</span></h2></div><p className="heading-aside">Selected production work, described by my technical contribution and project context.</p></div><div className="project-grid">{PROJECTS.map((project, i) => <article className={`project-card project-${i + 1}`} key={project.name}><div className="project-card-top"><span className="project-number">0{i + 1} / CASE STUDY</span><span className="project-glyph">{i === 0 ? <Mail /> : i === 1 ? <Zap /> : <Database />}</span></div><p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-desc">{project.description}</p><div className="project-contribution"><span>MY CONTRIBUTION</span><p>{project.contribution}</p></div><div className="tag-row">{project.stack.map(x => <span key={x}>{x}</span>)}</div></article>)}</div></section>

      <section id="skills" className="content-section skills-section"><div className="section-wrap"><div className="section-heading split-heading"><div><p className="eyebrow">05 — TOOLKIT</p><h2>Comfortable across<br /><span className="accent">the stack.</span></h2></div><p className="heading-aside">Tools and technologies used across application development, business systems, and production environments.</p></div><div className="skills-grid">{TECH_STACK.map((group, i) => {const I=IconMap[i] ?? Code2;return <article className="skill-card" key={group.category}><div className="skill-title"><span><I size={18}/></span><h3>{group.category}</h3></div><div className="tag-row">{group.skills.map(skill=><span key={skill}>{skill}</span>)}</div></article>})}</div><div className="integration-line"><Globe2 size={18}/><p><strong>Production integrations:</strong> Razorpay · Cashfree · Shiprocket · SMTP & transactional email · REST APIs</p></div></div></section>

      <section className="content-section education-section section-wrap"><div className="section-heading"><p className="eyebrow">ALWAYS LEARNING</p><h2>Foundations that<br /><span className="accent">keep growing.</span></h2></div><div className="education-grid">{EDUCATION.map(item=><article className="education-card" key={item.institution}><p className="job-period">{item.period}</p><h3>{item.degree}</h3><p className="company">{item.institution}</p><p className="education-grade">{item.grade}</p></article>)}</div></section>

      <section id="contact" className="contact-section"><div className="section-wrap contact-wrap"><div><p className="eyebrow">NEXT — LET’S CONNECT</p><h2>Have a production<br />problem to solve?</h2><p className="contact-lede">I’m interested in teams building useful products and dependable systems. Tell me what you’re working on.</p><a className="button button-primary" href={`mailto:${SOCIAL_LINKS.email}`}>Start a conversation <ArrowUpRight size={17}/></a></div><div className="contact-card"><div className="contact-top"><span>DIRECT CONTACT</span><span className="status-dot" /></div><a href={`mailto:${SOCIAL_LINKS.email}`}><Mail size={19}/><span><small>EMAIL</small><strong>{SOCIAL_LINKS.email}</strong></span><ArrowUpRight size={16}/></a><a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer"><Linkedin size={19}/><span><small>LINKEDIN</small><strong>Connect professionally</strong></span><ArrowUpRight size={16}/></a><a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer"><Github size={19}/><span><small>GITHUB</small><strong>Explore my repositories</strong></span><ArrowUpRight size={16}/></a></div></div></section>
    </main>
    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">GR</span><span><strong>Guru Maheswar Reddy</strong><small>FULL STACK · PRODUCTION ENGINEERING</small></span></a><p>© {new Date().getFullYear()} Guru Maheswar Reddy · Built with care for the web.</p><a className="back-top" href="#home">Back to top ↑</a></footer>
  </div>;
}
