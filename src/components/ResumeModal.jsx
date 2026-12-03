import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  X, 
  Download, 
  Printer, 
  ExternalLink, 
  GraduationCap, 
  Award, 
  Briefcase, 
  Code2, 
  CheckCircle2, 
  Mail, 
  MapPin, 
  Github, 
  Linkedin 
} from 'lucide-react';
import { personalInfo, educationTimeline, projects, skillCategories } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // Generate formatted markdown / text resume and download
    const resumeContent = `
============================================================
              ${personalInfo.name.toUpperCase()}
  ${personalInfo.degree} - Class of ${personalInfo.graduation}
  Email: ${personalInfo.email}
  College: ${personalInfo.college} | CGPA: ${personalInfo.cgpa}
  LinkedIn: ${personalInfo.linkedin} | GitHub: ${personalInfo.github}
============================================================

CAREER OBJECTIVE:
${personalInfo.bio}

EDUCATION:
* ${educationTimeline[0].degree}
  ${educationTimeline[0].institution} (${educationTimeline[0].period})
  CGPA: ${educationTimeline[0].score} (${educationTimeline[0].scoreSubtext})

* ${educationTimeline[1].degree}
  ${educationTimeline[1].institution} (${educationTimeline[1].period})
  Score: ${educationTimeline[1].score}

* ${educationTimeline[2].degree}
  ${educationTimeline[2].institution} (${educationTimeline[2].period})
  Score: ${educationTimeline[2].score}

TECHNICAL SKILLS:
* Programming Languages: Python, C
* Databases: SQL, MySQL
* AI & Machine Learning: Machine Learning Fundamentals, Predictive Modeling, Data Preprocessing, Data Analysis
* Developer Tools: VS Code, Jupyter Notebook, Tableau
* Areas of Interest: Artificial Intelligence, Machine Learning, LLMs, AI Agents, Recommendation Systems, Semantic Search, Backend Development

KEY PROJECTS:
1. ${projects[0].title}
   Technologies: ${projects[0].technologies.join(', ')}
   Description: ${projects[0].shortDescription}

2. ${projects[1].title}
   Technologies: ${projects[1].technologies.join(', ')}
   Description: ${projects[1].shortDescription}

3. ${projects[2].title}
   Technologies: ${projects[2].technologies.join(', ')}
   Description: ${projects[2].shortDescription}

4. ${projects[3].title} (Role: Project Manager)
   Technologies: ${projects[3].technologies.join(', ')}
   Description: ${projects[3].shortDescription}

LEADERSHIP & EXPERIENCE:
* Project Manager - FarmProfit:
  - Project planning and coordination
  - Team collaboration and goal alignment
  - Task management and milestone tracking
  - Scoping feature requirements and agricultural insights
============================================================
`;
    const blob = new Blob([resumeContent.trim()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Mannepalli_Harsha_Priya_Resume.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-4xl bg-[#0e111d] border border-white/10 rounded-2xl shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Bar */}
        <div className="h-2 w-full bg-gradient-to-r from-brand-purple via-brand-electric to-brand-cyan" />

        {/* Modal Controls Header */}
        <div className="p-4 sm:p-6 pb-4 flex items-center justify-between border-b border-white/10 bg-[#0a0d16]">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-white text-base sm:text-lg">
              Resume Preview
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-brand-purple/20 text-brand-accent border border-brand-purple/30">
              Verified Candidate
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-brand-purple to-brand-cyan text-white shadow hover:opacity-90 transition-opacity"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download File</span>
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>

            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Paper / Sheet Representation */}
        <div className="p-6 sm:p-10 max-h-[75vh] overflow-y-auto bg-[#0a0d17] text-slate-200 font-sans space-y-6">
          
          {/* Header Block */}
          <div className="border-b border-white/10 pb-6 text-center sm:text-left sm:flex sm:items-start sm:justify-between gap-4">
            <div>
              <h1 id="resume-modal-title" className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">
                {personalInfo.name}
              </h1>
              <p className="text-sm font-medium text-brand-accent mt-0.5">
                {personalInfo.headline}
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-400 mt-2 font-mono">
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-brand-purple" />
                  {personalInfo.email}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-cyan" />
                  India
                </span>
                <span className="text-emerald-400 font-semibold">
                  CGPA: {personalInfo.cgpa}
                </span>
              </div>
            </div>

            <div className="mt-4 sm:mt-0 flex sm:flex-col items-center sm:items-end justify-center gap-2 text-xs font-mono">
              <span className="px-2.5 py-1 rounded bg-[#131728] border border-white/5 text-slate-300">
                Graduation: 2028
              </span>
              <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                B.Tech CSE (AI & ML)
              </span>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-brand-accent mb-2 font-bold flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Professional Summary</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-[#0e1220] p-4 rounded-xl border border-white/5">
              {personalInfo.bio}
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-brand-accent mb-3 font-bold flex items-center gap-2">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Education</span>
            </h2>
            <div className="space-y-3">
              {educationTimeline.map((edu, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#0e1220] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-xs text-slate-400">{edu.institution}</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="text-xs font-mono font-bold text-brand-cyan block">
                      {edu.metricType}: {edu.score}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-brand-accent mb-3 font-bold flex items-center gap-2">
              <Code2 className="w-3.5 h-3.5" />
              <span>Technical Skills</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {skillCategories.map((cat, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-[#0e1220] border border-white/5">
                  <span className="text-slate-400 font-mono block mb-1 text-[11px] font-semibold">
                    {cat.category}:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((s, sIdx) => (
                      <span key={sIdx} className="px-2 py-0.5 rounded bg-white/5 text-slate-200 border border-white/5">
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-brand-accent mb-3 font-bold flex items-center gap-2">
              <Award className="w-3.5 h-3.5" />
              <span>Key Projects</span>
            </h2>
            <div className="space-y-3">
              {projects.map((proj, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#0e1220] border border-white/5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h3 className="text-xs sm:text-sm font-bold text-white">
                      {proj.title}
                    </h3>
                    {proj.isLeadership && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                        {proj.leadershipRole}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-2">
                    {proj.shortDescription}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-slate-400">
                    <span className="text-slate-500">Tech:</span>
                    {proj.technologies.map((t, tIdx) => (
                      <span key={tIdx} className="text-slate-300">
                        {t}{tIdx < proj.technologies.length - 1 ? ',' : ''}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </motion.div>
    </motion.div>
  );
}
