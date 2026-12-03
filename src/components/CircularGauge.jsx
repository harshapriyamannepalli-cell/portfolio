import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CountUpNumber } from './MotionReveal';

const colorTokens = {
  indigo: { stroke: '#6366f1', text: 'text-indigo-700 dark:text-indigo-300' },
  violet: { stroke: '#8b5cf6', text: 'text-violet-700 dark:text-violet-300' },
  cyan: { stroke: '#06b6d4', text: 'text-cyan-700 dark:text-cyan-300' },
  emerald: { stroke: '#10b981', text: 'text-emerald-700 dark:text-emerald-300' },
  amber: { stroke: '#f59e0b', text: 'text-amber-700 dark:text-amber-300' },
};

export default function CircularGauge({ label, value, sublabel, color = 'indigo' }) {
  const shouldReduceMotion = useReducedMotion();
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (value / 100) * circumference;
  const token = colorTokens[color] || colorTokens.indigo;

  return (
    <div className="rounded-2xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 p-4 flex flex-col items-center text-center">
      <div className="relative w-24 h-24 flex items-center justify-center mb-2">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96" aria-hidden="true">
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="7"
            className="text-slate-200 dark:text-slate-800"
          />
          {shouldReduceMotion ? (
            <circle
              cx="48"
              cy="48"
              r={radius}
              fill="none"
              stroke={token.stroke}
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={targetOffset}
            />
          ) : (
            <motion.circle
              cx="48"
              cy="48"
              r={radius}
              fill="none"
              stroke={token.stroke}
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              whileInView={{ strokeDashoffset: targetOffset }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
          )}
        </svg>
        <div className={`absolute font-display text-lg font-bold ${token.text}`}>
          <CountUpNumber value={value} decimals={1} suffix="%" />
        </div>
      </div>

      <div className="text-sm font-semibold text-slate-900 dark:text-white">{label}</div>
      {sublabel && (
        <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-0.5">
          {sublabel}
        </div>
      )}
    </div>
  );
}
