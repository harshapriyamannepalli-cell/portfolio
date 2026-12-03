import React from 'react';
import { GraduationCap, Award, Calendar, Building2 } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      <div className="mb-12">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-cyan-300 mb-2">
          Academic Background
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          Education
        </h2>
      </div>

      <div className="relative pl-7 sm:pl-9 space-y-6 max-w-3xl">
        <div
          className="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-indigo-500 via-violet-500 to-cyan-500"
          aria-hidden="true"
        />

        {education.map((item) => (
          <div key={item.degree} className="relative">
            {/* Timeline dot */}
            <span
              className="absolute -left-[22px] sm:-left-[26px] top-6 w-4 h-4 rounded-full bg-white dark:bg-[#080b16] border-[3px] border-indigo-600 dark:border-cyan-400"
              aria-hidden="true"
            />

            <div className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-500/30">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{item.period}</span>
                </span>
                <span className="font-display text-sm sm:text-base font-bold text-emerald-700 dark:text-emerald-300">
                  {item.score}
                </span>
              </div>

              <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-1">
                {item.degree}
              </h3>

              <div className="flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                <Building2 className="w-4 h-4 text-indigo-600 dark:text-cyan-400 shrink-0" />
                <span>{item.institution}</span>
              </div>

              {item.note && (
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {item.note}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}