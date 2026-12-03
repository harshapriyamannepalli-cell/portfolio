import React from 'react';
import { Award, BadgeCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function Certifications() {
  const { certifications } = portfolioData;

  return (
    <section
      id="certifications"
      className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      <div className="mb-12">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-cyan-300 mb-2">
          Credentials
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          Certifications
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
        {certifications.map((cert) => (
          <div
            key={cert.title}
            className="glass-card glass-card-hover rounded-2xl p-6 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500" />
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-100 dark:bg-cyan-950/70 border border-cyan-200 dark:border-cyan-500/30 text-cyan-800 dark:text-cyan-300 flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-800 dark:text-cyan-300 block mb-1">
                  Certification
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-1">
                  {cert.title}
                </h3>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Issued by {cert.issuer}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  <BadgeCheck className="w-4 h-4" />
                  <span>Completed</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}