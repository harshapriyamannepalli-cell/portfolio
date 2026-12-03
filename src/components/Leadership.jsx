import React from 'react';
import { 
  Users, 
  Award, 
  CheckCircle2, 
  Calendar, 
  Compass, 
  ListTodo, 
  Sparkles, 
  ArrowRight,
  TrendingUp,
  Workflow
} from 'lucide-react';
import { leadershipExperience } from '../data/portfolioData';

export default function Leadership() {
  return (
    <section id="leadership" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-400 uppercase tracking-wider mb-3">
          <Award className="w-3.5 h-3.5" />
          <span>Management & Teamwork</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight mb-4">
          Leadership & Project{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
            Experience
          </span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Demonstrated capability in guiding technical deliverables, team synchronization, and goal-oriented execution.
        </p>
      </div>

      <div className="glass-card rounded-2xl p-6 sm:p-9 border border-white/10 relative overflow-hidden">
        
        {/* Top green/cyan gradient line */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500" />

        {/* Role Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10 mb-8">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                <Users className="w-3.5 h-3.5" />
                <span>Project Leadership</span>
              </span>
              <span className="text-xs font-mono text-slate-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                {leadershipExperience.organization}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
              {leadershipExperience.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-[#121626] px-3.5 py-2 rounded-xl border border-white/5 w-fit">
            <Calendar className="w-4 h-4 text-emerald-400" />
            <span>Academic Project Lifecycle</span>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="mb-8 p-4 sm:p-5 rounded-xl bg-[#0d101d]/80 border border-white/5">
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {leadershipExperience.summary}
          </p>
        </div>

        {/* Core Responsibilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {leadershipExperience.responsibilities.map((resp, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 rounded-xl bg-[#121626]/70 border border-white/5 hover:border-emerald-500/30 hover:bg-[#151a2e] transition-all group"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-mono text-xs font-bold shrink-0 group-hover:scale-110 transition-transform">
                  0{idx + 1}
                </div>
                <h4 className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">
                  {resp.title}
                </h4>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed pl-9">
                {resp.description}
              </p>
            </div>
          ))}

          {/* Collaborative Values Card */}
          <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-emerald-950/30 to-[#121626]/80 border border-emerald-500/20 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2">
                <Workflow className="w-4 h-4" />
                <span>Leadership Philosophy</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed italic">
                "{leadershipExperience.quote}"
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[11px] text-emerald-400/90 font-mono">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Realistic & Measurable Scoping</span>
            </div>
          </div>
        </div>

        {/* Editable note for transparency */}
        <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-[11px] text-slate-500 font-mono flex items-center justify-between flex-wrap gap-2">
          <span>Note: Scope and responsibilities represent actual academic project execution.</span>
          <span className="text-slate-400">Content easily editable in src/data/portfolioData.js</span>
        </div>

      </div>

    </section>
  );
}
