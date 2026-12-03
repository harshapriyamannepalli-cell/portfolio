import React, { useState } from 'react';
import { ArrowRight, Mail, Github, Linkedin } from 'lucide-react';
import portfolioAssets from 'virtual:portfolio-assets';
import { portfolioData } from '../data/portfolio';

export default function Hero() {
  const { profile } = portfolioData;
  const [imgError, setImgError] = useState(false);

  const photoSrc = portfolioAssets.profileSrc;
  const showPhoto = Boolean(photoSrc) && !imgError;

  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (el) {
      const navHeight = 76;
      const top = el.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left / Text Content */}
        <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
          {/* Open to internships badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-500/40 text-xs sm:text-sm font-medium text-emerald-800 dark:text-emerald-300 mb-6">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-emerald-400" />
            </span>
            <span>{profile.badge}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            {profile.name}
          </h1>

          <p className="text-lg sm:text-xl font-semibold text-indigo-700 dark:text-cyan-300 mb-3">
            {profile.roleLine}
          </p>

          <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed">
            {profile.valueStatement}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-10">
            <button
              type="button"
              onClick={() => scrollToSection('#projects')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 hover:brightness-110 shadow-lg shadow-indigo-600/20 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900/90 border border-slate-300 dark:border-white/15 hover:border-indigo-500 dark:hover:border-cyan-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <Mail className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
              <span>Email Me</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center lg:justify-start gap-3">
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="p-3 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-300 dark:border-white/15 text-slate-800 dark:text-slate-100 hover:border-indigo-500 dark:hover:border-cyan-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
              className="p-3 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-300 dark:border-white/15 text-slate-800 dark:text-slate-100 hover:border-indigo-500 dark:hover:border-cyan-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Right / Polished Portrait Frame */}
        <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
          <div className="photo-tilt-frame relative">
            {/* Subtle glow behind ring */}
            <div
              className="absolute -inset-3 rounded-full bg-gradient-to-tr from-indigo-500/25 via-violet-500/20 to-cyan-500/25 blur-2xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="photo-tilt-inner relative w-64 h-64 sm:w-72 sm:h-72 rounded-full p-1.5 bg-gradient-to-tr from-indigo-500 via-violet-500 to-cyan-400 shadow-2xl">
              <div className="w-full h-full rounded-full overflow-hidden bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
                {showPhoto ? (
                  <img
                    src={photoSrc}
                    alt={profile.photo.alt}
                    width={profile.photo.width}
                    height={profile.photo.height}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={profile.photo.alt}
                    className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-indigo-950 via-slate-900 to-cyan-950 text-white select-none"
                  >
                    <span className="font-display text-6xl font-bold tracking-wider bg-gradient-to-r from-indigo-300 via-violet-200 to-cyan-300 bg-clip-text text-transparent">
                      {profile.initials}
                    </span>
                    <span className="mt-2 text-xs font-medium text-slate-300 tracking-wide">
                      AI &amp; ML Portfolio
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
