import React from 'react';
import {
  BrainCircuit,
  Cpu,
  Network,
  MessageSquareText,
  Bot,
  Share2,
  Server,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const iconMap = {
  brain: BrainCircuit,
  cpu: Cpu,
  network: Network,
  message: MessageSquareText,
  bot: Bot,
  share: Share2,
  server: Server,
};

const accentStyles = {
  indigo:
    'bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30',
  violet:
    'bg-violet-100 dark:bg-violet-950/80 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30',
  cyan: 'bg-cyan-100 dark:bg-cyan-950/80 text-cyan-800 dark:text-cyan-300 border-cyan-200 dark:border-cyan-500/30',
  emerald:
    'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30',
};

export default function Interests() {
  return (
    <section
      id="interests"
      className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      <div className="mb-12">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-cyan-300 mb-2">
          What I Explore
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          My Interests
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {portfolioData.interests.map((interest) => {
          const IconComponent = iconMap[interest.icon] || BrainCircuit;
          const accent = accentStyles[interest.accent] || accentStyles.indigo;

          return (
            <div
              key={interest.label}
              className="glass-card glass-card-hover rounded-2xl p-5 flex items-center gap-4"
            >
              <div
                className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${accent}`}
              >
                <IconComponent className="w-6 h-6" />
              </div>
              <h3 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-snug">
                {interest.label}
              </h3>
            </div>
          );
        })}
      </div>
    </section>
  );
}