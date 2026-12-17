import React from 'react';
import { Code2, AppWindow, Server, ShoppingBag, Sparkles } from 'lucide-react';
import { EXPERTISE } from '../constants';
import RevealOnScroll from './RevealOnScroll';

const icons = [Code2, AppWindow, Server, ShoppingBag];

const Expertise: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <RevealOnScroll>
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight flex items-center gap-3">
          <Sparkles className="w-7 h-7 text-emerald-500" />
          Technical Expertise
        </h2>
        <p className="text-neutral-500 mt-2 max-w-2xl">
          Core areas from my professional work at The Website Makers — full-stack
          development, ERP and business applications, and production server management.
        </p>
      </RevealOnScroll>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">
        {EXPERTISE.map((area, i) => {
          const Icon = icons[i] ?? Code2;
          return (
            <RevealOnScroll key={area.title} delay={i * 80} className="h-full">
              <div className="h-full border border-neutral-800 bg-black/60 p-6 hover:border-emerald-500/40 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <Icon className="w-5 h-5 text-emerald-500 shrink-0" />
                  <h3 className="text-white font-semibold">{area.title}</h3>
                </div>
                <p className="text-neutral-400 text-sm leading-relaxed">{area.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {area.skills.map((skill) => (
                    <span key={skill} className="text-[11px] text-neutral-300 bg-neutral-900 px-2 py-1 border border-neutral-800 font-mono">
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
  );
};

export default Expertise;
