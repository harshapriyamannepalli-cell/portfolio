import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Target,
  Upload,
  SlidersHorizontal,
  BookOpenCheck,
  Sparkles,
  BarChart3,
  History,
  LayoutDashboard,
  HardDrive,
  SunMoon,
  ShieldCheck,
  Database,
  CheckCircle2,
  ArrowRight,
  Cpu,
  Eye,
  Leaf,
  Sprout,
  UserCheck,
  ChevronDown,
} from 'lucide-react';
import portfolioAssets from 'virtual:portfolio-assets';
import { portfolioData } from '../data/portfolio';
import CircularGauge from './CircularGauge';
import ScreenshotGallery from './ScreenshotGallery';

const featureIcons = {
  Target,
  Upload,
  SlidersHorizontal,
  BookOpenCheck,
  Sparkles,
  BarChart3,
  History,
  LayoutDashboard,
  HardDrive,
  SunMoon,
};

const statusBadgeStyles = {
  emerald:
    'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-500/40',
  indigo:
    'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-300 border-indigo-300 dark:border-indigo-500/40',
  amber:
    'bg-amber-50 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-500/40',
  violet:
    'bg-violet-50 dark:bg-violet-950/70 text-violet-800 dark:text-violet-300 border-violet-300 dark:border-violet-500/40',
};

function PipelineDiagram({ steps, accent = 'indigo' }) {
  const shouldReduceMotion = useReducedMotion();

  const accentStep =
    accent === 'cyan'
      ? 'bg-cyan-100 dark:bg-cyan-950/80 text-cyan-800 dark:text-cyan-300 border-cyan-300 dark:border-cyan-500/40'
      : 'bg-indigo-100 dark:bg-indigo-950/80 text-indigo-800 dark:text-indigo-300 border-indigo-300 dark:border-indigo-500/40';

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {steps.map((node, idx) => {
        const Wrapper = shouldReduceMotion ? 'div' : motion.div;
        const motionProps = shouldReduceMotion
          ? {}
          : {
              initial: { opacity: 0, y: 12 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true, margin: '-20px' },
              transition: { duration: 0.35, delay: idx * 0.06 },
            };

        return (
          <Wrapper
            key={node.step}
            {...motionProps}
            className="rounded-xl bg-slate-100/80 dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 p-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${accentStep}`}
                >
                  Step {node.step}
                </span>
                {idx < steps.length - 1 && (
                  <ArrowRight
                    className="w-4 h-4 text-slate-400 dark:text-slate-500 hidden sm:block"
                    aria-hidden="true"
                  />
                )}
              </div>
              <h5 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-1">
                {node.title}
              </h5>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {node.detail}
              </p>
            </div>
          </Wrapper>
        );
      })}
    </div>
  );
}

function CompactProjectCard({ proj, index }) {
  const [expanded, setExpanded] = React.useState(false);
  const IconComp = index === 0 ? Leaf : Sprout;

  return (
    <article
      id={proj.id}
      className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-violet-500 to-emerald-500" />

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            <IconComp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>{proj.domain}</span>
          </span>
          <span
            className={`text-xs font-semibold px-3 py-1 rounded-full border ${
              statusBadgeStyles[proj.statusTone]
            }`}
          >
            {proj.status}
          </span>
        </div>

        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
          {proj.title}
        </h3>

        {proj.role && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-violet-100 dark:bg-violet-950/70 border border-violet-300 dark:border-violet-500/40 text-xs font-semibold text-violet-900 dark:text-violet-200 mb-3">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Role: {proj.role}</span>
          </div>
        )}

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
          {proj.objective}
        </p>

        <div className="mb-4">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
            Core Ideas
          </h4>
          <div className="flex flex-wrap gap-2">
            {proj.coreIdeas.map((idea) => (
              <span
                key={idea}
                className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200"
              >
                {idea}
              </span>
            ))}
          </div>
        </div>

        {/* Expandable details */}
        {expanded && proj.features && (
          <div className="mb-4 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2.5">
              Key Features
            </h4>
            <ul className="space-y-2">
              {proj.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 italic mb-4">
          Why it matters: {proj.whyItMatters}
        </p>
      </div>

      <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
        {proj.tech && proj.tech.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {proj.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-200/80 dark:bg-white/10 text-slate-900 dark:text-slate-200 border border-slate-300 dark:border-white/10"
              >
                {t}
              </span>
            ))}
          </div>
        ) : (
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 italic">
            Stack not finalized
          </span>
        )}

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium bg-white dark:bg-slate-900 border border-slate-300 dark:border-white/15 text-slate-800 dark:text-slate-200 hover:border-indigo-500 dark:hover:border-cyan-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          {expanded ? 'Hide Details' : 'View Details'}
          <ChevronDown
            className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
          />
        </button>
      </div>
    </article>
  );
}

export default function Projects() {
  const { placementIQ, imageDetector, compactProjects, projectsIntro } = portfolioData;

  const jumpLinks = [
    { id: placementIQ.id, label: placementIQ.shortLabel },
    { id: imageDetector.id, label: imageDetector.shortLabel },
    ...compactProjects.map((p) => ({ id: p.id, label: p.shortLabel })),
  ];

  const handleJump = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const navHeight = 80;
      const top = el.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="projects"
      className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      {/* Header + Jump Menu */}
      <div className="mb-10">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-cyan-300 mb-2">
          Selected Work
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
          Projects &amp; Case Studies
        </h2>
        <p className="text-base text-slate-700 dark:text-slate-300 max-w-3xl mb-6">
          {projectsIntro}
        </p>

        {/* Project Jump-Menu */}
        <nav
          aria-label="Project jump menu"
          className="flex flex-wrap items-center gap-2"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mr-1">
            Jump to:
          </span>
          {jumpLinks.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleJump(item.id)}
              className="px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium bg-white dark:bg-slate-900 border border-slate-300 dark:border-white/15 text-slate-800 dark:text-slate-200 hover:border-indigo-500 dark:hover:border-cyan-400 transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="space-y-12">
        {/* ============================================================
            FEATURED CASE STUDY A: PlacementIQ
        ============================================================ */}
        <article
          id={placementIQ.id}
          className="glass-card rounded-2xl p-6 sm:p-8 lg:p-10 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500" />

          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-cyan-300">
              Featured Case Study • {placementIQ.domain}
            </span>
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                statusBadgeStyles[placementIQ.statusTone]
              }`}
            >
              {placementIQ.status}
            </span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6">
            {placementIQ.title}
          </h3>

          {/* Optional Demo Video (only if public/portfolio/demo.mp4 exists) */}
          {portfolioAssets.hasDemoVideo && (
            <div className="mb-8 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-950 shadow-lg">
              <video
                controls
                preload="metadata"
                className="w-full max-h-[460px] object-contain"
              >
                <source src={placementIQ.videoPath} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          )}

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            <div className="rounded-xl bg-slate-100/80 dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 p-5">
              <h4 className="font-display text-base font-bold text-slate-900 dark:text-white mb-2">
                Problem
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {placementIQ.problem}
              </p>
            </div>
            <div className="rounded-xl bg-slate-100/80 dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 p-5">
              <h4 className="font-display text-base font-bold text-slate-900 dark:text-white mb-2">
                Solution
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {placementIQ.solution}
              </p>
            </div>
          </div>

          {/* Transparent Synthetic Dataset Disclosure */}
          <div className="rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-500/35 p-5 mb-8">
            <div className="flex items-start gap-3">
              <Database className="w-5 h-5 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-display text-base font-bold text-amber-950 dark:text-amber-200 mb-1">
                  {placementIQ.datasetDisclosure.headline}
                </h4>
                <p className="text-sm text-amber-900 dark:text-amber-100/90 mb-3">
                  {placementIQ.datasetDisclosure.summary}
                </p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {placementIQ.datasetDisclosure.notes.map((note) => (
                    <span
                      key={note}
                      className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white/80 dark:bg-slate-900/70 border border-amber-200 dark:border-amber-500/30 text-amber-950 dark:text-amber-200"
                    >
                      {note}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-amber-900 dark:text-amber-200/90 leading-relaxed">
                  <strong>Target:</strong> {placementIQ.datasetDisclosure.target} •{' '}
                  <strong>Features:</strong>{' '}
                  {placementIQ.datasetDisclosure.features.join(', ')}
                </p>
              </div>
            </div>
          </div>

          {/* ML Pipeline Diagram */}
          <div className="mb-8">
            <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-indigo-600 dark:text-cyan-400" />
              <span>End-to-End ML Pipeline</span>
            </h4>
            <PipelineDiagram steps={placementIQ.pipeline} accent="indigo" />
          </div>

          {/* Circular Performance Gauges */}
          <div className="mb-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Best Model Metrics — {placementIQ.bestModelName}
              </h4>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Measured on the 10,000-record synthetic dataset
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {placementIQ.metrics.map((metric) => (
                <CircularGauge
                  key={metric.label}
                  label={metric.label}
                  value={metric.value}
                  sublabel={metric.sublabel}
                  color={metric.color}
                />
              ))}
            </div>
          </div>

          {/* Feature Icon Card Grid */}
          <div className="mb-8">
            <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-3">
              Key System Features
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {placementIQ.features.map((feat) => {
                const IconComp = featureIcons[feat.icon] || Sparkles;
                return (
                  <div
                    key={feat.title}
                    className="rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 p-4 flex items-start gap-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-cyan-300 flex items-center justify-center shrink-0">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {feat.title}
                      </h5>
                      <p className="text-xs text-slate-700 dark:text-slate-300 mt-0.5 leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Responsible AI + What I Learned */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">
            <div className="rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-500/35 p-5">
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck className="w-5 h-5 text-emerald-700 dark:text-emerald-300" />
                <h4 className="font-display text-base font-bold text-emerald-950 dark:text-emerald-200">
                  Responsible AI Guardrails
                </h4>
              </div>
              <ul className="space-y-2">
                {placementIQ.responsibleAI.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-emerald-900 dark:text-emerald-100/90"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-300 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-slate-100/80 dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 p-5">
              <h4 className="font-display text-base font-bold text-slate-900 dark:text-white mb-3">
                What I Learned
              </h4>
              <ul className="space-y-2">
                {placementIQ.whatILearned.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <span className="text-indigo-600 dark:text-cyan-400 font-bold mt-0.5">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tech Chips */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2.5">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {placementIQ.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-lg text-xs sm:text-sm font-medium bg-slate-200/80 dark:bg-white/10 text-slate-900 dark:text-slate-200 border border-slate-300 dark:border-white/10"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Screenshot Gallery (renders only if files exist in public/portfolio/placementiq/) */}
          <ScreenshotGallery
            images={portfolioAssets.placementiqScreenshots}
            captions={placementIQ.screenshotCaptions}
            title="PlacementIQ"
          />
        </article>

        {/* ============================================================
            FEATURED CASE STUDY B: Image & Video Detector
        ============================================================ */}
        <article
          id={imageDetector.id}
          className="glass-card rounded-2xl p-6 sm:p-8 lg:p-10 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-500" />

          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-800 dark:text-cyan-300">
              Featured Case Study • {imageDetector.domain}
            </span>
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                statusBadgeStyles[imageDetector.statusTone]
              }`}
            >
              {imageDetector.status}
            </span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6">
            {imageDetector.title}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            <div className="rounded-xl bg-slate-100/80 dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 p-5">
              <h4 className="font-display text-base font-bold text-slate-900 dark:text-white mb-2">
                Objective
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {imageDetector.objective}
              </p>
            </div>
            <div className="rounded-xl bg-slate-100/80 dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 p-5">
              <h4 className="font-display text-base font-bold text-slate-900 dark:text-white mb-2">
                Why It Matters
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {imageDetector.whyItMatters}
              </p>
            </div>
          </div>

          {/* Pipeline Diagram */}
          <div className="mb-8">
            <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <Eye className="w-5 h-5 text-cyan-700 dark:text-cyan-300" />
              <span>Detection &amp; Verification Pipeline</span>
            </h4>
            <PipelineDiagram steps={imageDetector.pipeline} accent="cyan" />
          </div>

          {/* Feature Grid */}
          <div className="mb-8">
            <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-3">
              Implemented Capabilities
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {imageDetector.features.map((feat) => (
                <div
                  key={feat}
                  className="rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 p-3.5 flex items-center gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-cyan-700 dark:text-cyan-300 shrink-0" />
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200 capitalize">
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Chips */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2.5">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {imageDetector.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-lg text-xs sm:text-sm font-medium bg-slate-200/80 dark:bg-white/10 text-slate-900 dark:text-slate-200 border border-slate-300 dark:border-white/10"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Gallery ONLY if images exist in public/portfolio/image-detector/ */}
          <ScreenshotGallery
            images={portfolioAssets.detectorScreenshots}
            title="Image & Video Detector"
          />
        </article>

        {/* ============================================================
            COMPACT CARDS: Projects 3 & 4
        ============================================================ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {compactProjects.map((proj, index) => (
            <CompactProjectCard key={proj.id} proj={proj} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
