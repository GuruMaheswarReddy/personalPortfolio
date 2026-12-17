import React, { useState } from 'react';
import { Mail, Github, Linkedin, Send } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';
import RevealOnScroll from './RevealOnScroll';

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || `Portfolio enquiry from ${form.name || 'a visitor'}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${SOCIAL_LINKS.email}?subject=${subject}&body=${body}`;
  };

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const inputClass =
    'w-full bg-black border border-neutral-800 px-3.5 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-emerald-500/60 transition-colors';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <RevealOnScroll>
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Contact Me</h2>
        <p className="text-neutral-500 mt-2 max-w-2xl">
          Have a website or e-commerce project in mind? Reach out by email or through
          LinkedIn and GitHub.
        </p>
      </RevealOnScroll>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10 items-start">
        {/* Direct links */}
        <div className="lg:col-span-5 space-y-4">
          <RevealOnScroll delay={100}>
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="flex items-center gap-4 border border-neutral-800 bg-black/60 p-5 hover:border-emerald-500/40 transition-colors group"
            >
              <span className="w-11 h-11 shrink-0 border border-neutral-800 bg-neutral-950 flex items-center justify-center">
                <Mail className="w-5 h-5 text-emerald-500" />
              </span>
              <span>
                <span className="block text-white font-semibold text-sm">Email me at</span>
                <span className="block text-neutral-400 text-sm mt-0.5 group-hover:text-neutral-200 break-all">
                  {SOCIAL_LINKS.email}
                </span>
              </span>
            </a>
          </RevealOnScroll>

          <RevealOnScroll delay={200}>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 border border-neutral-800 bg-black/60 p-5 hover:border-emerald-500/40 transition-colors group"
            >
              <span className="w-11 h-11 shrink-0 border border-neutral-800 bg-neutral-950 flex items-center justify-center">
                <Linkedin className="w-5 h-5 text-emerald-500" />
              </span>
              <span>
                <span className="block text-white font-semibold text-sm">Connect on LinkedIn</span>
                <span className="block text-neutral-400 text-sm mt-0.5 group-hover:text-neutral-200 break-all">
                  linkedin.com/in/endla-guru-maheswar-reddy-30a374320
                </span>
              </span>
            </a>
          </RevealOnScroll>

          <RevealOnScroll delay={300}>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 border border-neutral-800 bg-black/60 p-5 hover:border-emerald-500/40 transition-colors group"
            >
              <span className="w-11 h-11 shrink-0 border border-neutral-800 bg-neutral-950 flex items-center justify-center">
                <Github className="w-5 h-5 text-emerald-500" />
              </span>
              <span>
                <span className="block text-white font-semibold text-sm">Find me on GitHub</span>
                <span className="block text-neutral-400 text-sm mt-0.5 group-hover:text-neutral-200 break-all">
                  github.com/GuruMaheswarReddy
                </span>
              </span>
            </a>
          </RevealOnScroll>
        </div>

        {/* Form (opens the visitor's email client — no data is stored on a server) */}
        <RevealOnScroll delay={200} className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="border border-neutral-800 bg-black/60 p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-mono text-neutral-400 mb-2">Your name</label>
                <input id="contact-name" required value={form.name} onChange={set('name')} placeholder="Full name" className={inputClass} />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-mono text-neutral-400 mb-2">Your email</label>
                <input id="contact-email" required type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" className={inputClass} />
              </div>
            </div>
            <div>
              <label htmlFor="contact-subject" className="block text-xs font-mono text-neutral-400 mb-2">Subject</label>
              <input id="contact-subject" value={form.subject} onChange={set('subject')} placeholder="Website / Shopify project enquiry" className={inputClass} />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-xs font-mono text-neutral-400 mb-2">Message</label>
              <textarea id="contact-message" required rows={5} value={form.message} onChange={set('message')} placeholder="Tell me about your project…" className={`${inputClass} resize-y`} />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 font-semibold text-sm hover:bg-neutral-200 transition-colors"
            >
              <Send className="w-4 h-4" /> Send Message
            </button>
            <p className="text-neutral-600 text-xs leading-relaxed">
              Submitting opens your email app with the message addressed to {SOCIAL_LINKS.email}.
              Nothing is submitted to or stored on this website.
            </p>
          </form>
        </RevealOnScroll>
      </div>
    </div>
  );
};

export default Contact;
