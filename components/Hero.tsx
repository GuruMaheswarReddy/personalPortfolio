import React from 'react';
import { ArrowRight, Mail, Github, Linkedin, MapPin } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

interface HeroProps {
  onNavigate: (section: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Intro */}
        <div className="lg:col-span-7 pt-6 lg:pt-0">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 border border-neutral-800 bg-neutral-950/60 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-mono tracking-wide text-neutral-300">
              Full Stack Developer <span className="text-neutral-600 mx-1">|</span> Web Application Developer
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold text-white tracking-tight leading-[1.05]">
            Guru Maheswar Reddy
          </h1>

          <p className="mt-4 text-lg md:text-xl text-neutral-200 font-medium">
            Full Stack Developer <span className="text-emerald-500 mx-1">|</span> Web Application Developer
            <span className="block text-neutral-400 font-normal mt-1 text-base md:text-lg">
              Shopify Developer <span className="text-emerald-500 mx-1">|</span> DevOps &amp; Deployment
            </span>
          </p>

          <p className="mt-6 text-base md:text-lg text-neutral-400 leading-relaxed max-w-2xl">
            I am a Full Stack Developer with 2+ years of professional experience in
            building web applications, developing e-commerce platforms, deploying
            production websites and managing server infrastructure. My experience
            includes developing ERP, CRM, Payroll and LMS applications, working with
            modern JavaScript technologies, managing databases, integrating REST APIs
            and handling VPS and cloud deployments. I have also been involved in 200+
            production website and application deployments at The Website Makers.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <button
              onClick={() => onNavigate('projects')}
              className="group bg-white text-black px-6 py-3.5 font-semibold text-sm tracking-wide hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
            >
              View My Work
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="border border-neutral-700 text-white px-6 py-3.5 font-semibold text-sm tracking-wide hover:border-emerald-500 hover:text-emerald-400 transition-colors flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </button>
          </div>

          <div className="flex items-center gap-5 mt-8">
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
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-neutral-500">
              <MapPin className="w-3.5 h-3.5" /> India
            </span>
          </div>
        </div>

        {/* Photo card */}
        <div className="lg:col-span-5 w-full max-w-sm mx-auto lg:max-w-none">
          <div className="border border-neutral-800 bg-neutral-950/60 p-2">
            <div className="relative overflow-hidden border border-neutral-800 aspect-[4/5] bg-black">
              <img
                src="/photo.jpeg"
                alt="Guru Maheswar Reddy"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://ui-avatars.com/api/?name=Guru+Maheswar+Reddy&background=0a0a0a&color=fff&size=800&bold=true";
                }}
              />
            </div>
            <div className="px-3 py-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-white font-semibold text-sm">Guru Maheswar Reddy</p>
                <p className="text-neutral-500 text-xs font-mono mt-0.5">Full Stack Developer · The Website Makers</p>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 shrink-0">
                Apr 2025 — Present
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-2 text-center">
            <div className="border border-neutral-800 bg-neutral-950/60 px-2 py-3">
              <p className="text-white font-bold text-sm">2+ Years</p>
              <p className="text-neutral-500 text-[10px] font-mono mt-1">PRO EXPERIENCE</p>
            </div>
            <div className="border border-neutral-800 bg-neutral-950/60 px-2 py-3">
              <p className="text-emerald-400 font-bold text-sm">200+ Deployments*</p>
              <p className="text-neutral-500 text-[10px] font-mono mt-1">AT THE WEBSITE MAKERS</p>
            </div>
            <div className="border border-neutral-800 bg-neutral-950/60 px-2 py-3">
              <p className="text-white font-bold text-sm">React · Node · Express</p>
              <p className="text-neutral-500 text-[10px] font-mono mt-1">CORE STACK</p>
            </div>
          </div>
          <p className="text-[11px] text-neutral-600 mt-2 leading-relaxed">
            *200+ deployments refers to the company-wide production deployment programme at The Website Makers that I contributed to managing.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
