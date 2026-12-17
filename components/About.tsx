import React from 'react';
import { Github, Linkedin, Mail, ShoppingBag, AppWindow, Rocket } from 'lucide-react';
import { ABOUT, SOCIAL_LINKS } from '../constants';
import RevealOnScroll from './RevealOnScroll';

const focusIcons = [ShoppingBag, AppWindow, Rocket];

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <RevealOnScroll>
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">About Me</h2>
        <p className="text-neutral-500 mt-2 max-w-2xl">
          Web Developer building e-commerce stores, business websites and web applications.
        </p>
      </RevealOnScroll>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Photo */}
        <div className="lg:col-span-4 w-full max-w-sm mx-auto lg:mx-0">
          <RevealOnScroll delay={100}>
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
            </div>
          </RevealOnScroll>
        </div>

        {/* Text */}
        <div className="lg:col-span-8 space-y-6">
          <RevealOnScroll delay={200}>
            <p className="text-base md:text-lg text-neutral-300 leading-relaxed">
              {ABOUT.intro}
            </p>
            <p className="text-base text-neutral-400 leading-relaxed mt-4">
              {ABOUT.intro2}
            </p>
          </RevealOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {ABOUT.bullets.map((item, i) => {
              const Icon = focusIcons[i] ?? ShoppingBag;
              return (
                <RevealOnScroll key={item.title} delay={300 + i * 100}>
                  <div className="h-full border border-neutral-800 bg-black/60 p-5 hover:border-neutral-600 transition-colors">
                    <Icon className="w-5 h-5 text-emerald-500 mb-3" />
                    <h4 className="text-white font-semibold text-sm">{item.title}</h4>
                    <p className="text-neutral-500 text-xs leading-relaxed mt-2">{item.desc}</p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>

          <RevealOnScroll delay={600}>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white border border-neutral-700 px-4 py-2.5 hover:border-emerald-500 hover:text-emerald-400 transition-colors"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white border border-neutral-700 px-4 py-2.5 hover:border-emerald-500 hover:text-emerald-400 transition-colors"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white border border-neutral-700 px-4 py-2.5 hover:border-emerald-500 hover:text-emerald-400 transition-colors"
              >
                <Mail className="w-4 h-4" /> {SOCIAL_LINKS.email}
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </div>
  );
};

export default About;
