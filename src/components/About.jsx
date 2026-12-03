import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import portfolioAssets from 'virtual:portfolio-assets';
import { portfolioData } from '../data/portfolio';

export default function About() {
  const { about, profile } = portfolioData;
  const [imgError, setImgError] = useState(false);

  const photoSrc = portfolioAssets.profileSrc;
  const showPhoto = Boolean(photoSrc) && !imgError;

  return (
    <section
      id="about"
      className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      <div className="glass-card rounded-2xl p-6 sm:p-10 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Portrait */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start order-1">
            <div className="photo-tilt-frame relative">
              <div
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-indigo-500/25 via-violet-500/20 to-cyan-500/25 blur-2xl pointer-events-none"
                aria-hidden="true"
              />
              <div className="photo-tilt-inner relative w-44 h-44 sm:w-52 sm:h-52 rounded-3xl p-1.5 bg-gradient-to-tr from-indigo-500 via-violet-500 to-cyan-400 shadow-2xl">
                <div className="w-full h-full rounded-[20px] overflow-hidden bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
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
                      <span className="font-display text-5xl font-bold tracking-wider bg-gradient-to-r from-indigo-300 via-violet-200 to-cyan-300 bg-clip-text text-transparent">
                        {profile.initials}
                      </span>
                      <span className="mt-2 text-[11px] font-medium text-slate-300 tracking-wide text-center px-3">
                        Add profile photo
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="lg:col-span-8 order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-500/30 text-xs font-semibold text-indigo-700 dark:text-indigo-300 uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>About Me</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-6">
              {about.heading}
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}