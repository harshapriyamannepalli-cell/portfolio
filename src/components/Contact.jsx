import React from 'react';
import { Mail, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function Contact() {
  const { contact, profile } = portfolioData;

  return (
    <section
      id="contact"
      className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      <div className="glass-card rounded-2xl p-6 sm:p-10 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500" />

        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-cyan-300 mb-2">
          Contact
        </span>

        <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
          {contact.heading}
        </h2>

        <p className="text-base text-slate-700 dark:text-slate-300 max-w-2xl mx-auto mb-8">
          {contact.description}
        </p>

        <div className="inline-block px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-sm sm:text-base font-semibold text-slate-900 dark:text-white mb-6 break-all">
          {contact.email}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 hover:brightness-110 shadow-lg shadow-indigo-600/20 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <Mail className="w-4 h-4" />
            <span>Email Me</span>
          </a>

          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-white/15 text-slate-800 dark:text-slate-100 hover:border-indigo-500 dark:hover:border-cyan-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <Github className="w-5 h-5" />
          </a>

          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-white/15 text-slate-800 dark:text-slate-100 hover:border-indigo-500 dark:hover:border-cyan-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}