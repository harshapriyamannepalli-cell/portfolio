import React from 'react';
import { Code2, BrainCircuit, Globe, Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const groupStyles = {
  indigo: {
    icon: Code2,
    iconBg: 'bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30',
    chip: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-900 dark:text-indigo-200 border-indigo-200 dark:border-indigo-500/30',
  },
  violet: {
    icon: BrainCircuit,
    iconBg: 'bg-violet-100 dark:bg-violet-950/80 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30',
    chip: 'bg-violet-50 dark:bg-violet-950/60 text-violet-900 dark:text-violet-200 border-violet-200 dark:border-violet-500/30',
  },
  cyan: {
    icon: Globe,
    iconBg: 'bg-cyan-100 dark:bg-cyan-950/80 text-cyan-800 dark:text-cyan-300 border-cyan-200 dark:border-cyan-500/30',
    chip: 'bg-cyan-50 dark:bg-cyan-950/60 text-cyan-900 dark:text-cyan-200 border-cyan-200 dark:border-cyan-500/30',
  },
  emerald: {
    icon: Wrench,
    iconBg: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30',
    chip: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 border-emerald-200 dark:border-emerald-500/30',
  },
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      <div className="mb-12">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-cyan-300 mb-2">
          Technical Stack
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          Skills &amp; Technologies
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {portfolioData.skills.map((category) => {
          const style = groupStyles[category.accent] || groupStyles.indigo;
          const IconComponent = style.icon;

          return (
            <div
              key={category.group}
              className="glass-card glass-card-hover rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center ${style.iconBg}`}
                >
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  {category.group}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3.5 py-1.5 rounded-xl text-sm font-medium border ${style.chip}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
