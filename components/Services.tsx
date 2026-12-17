import React from 'react';
import { Code2, AppWindow, Server, ShoppingBag, Globe, Wrench } from 'lucide-react';
import { SERVICES } from '../constants';
import RevealOnScroll from './RevealOnScroll';

const icons = [Code2, AppWindow, Server, ShoppingBag, Globe, Wrench];

const Services: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <RevealOnScroll>
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">What I Do</h2>
        <p className="text-neutral-500 mt-2 max-w-2xl">
          Website and web application development services from my professional work at
          The Website Makers and Arshith Fresh India Pvt. Ltd.
        </p>
      </RevealOnScroll>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
        {SERVICES.map((service, i) => {
          const Icon = icons[i] ?? Code2;
          return (
            <RevealOnScroll key={service.title} delay={i * 80} className="h-full">
              <div className="h-full border border-neutral-800 bg-black/60 p-6 hover:border-emerald-500/40 transition-colors">
                <Icon className="w-6 h-6 text-emerald-500 mb-4" />
                <h3 className="text-white font-semibold text-base">{service.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed mt-2">{service.description}</p>
              </div>
            </RevealOnScroll>
          );
        })}
      </div>
    </div>
  );
};

export default Services;
