import React from 'react';

export default function BackgroundEffects() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Subtle gradient mesh orbs */}
      <div className="mesh-orb absolute -top-24 left-[12%] w-[440px] h-[440px] rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 blur-[120px]" />
      <div className="mesh-orb absolute top-[35%] -right-20 w-[460px] h-[460px] rounded-full bg-cyan-500/10 dark:bg-cyan-500/12 blur-[130px]" />
      <div className="mesh-orb absolute bottom-[5%] -left-16 w-[480px] h-[480px] rounded-full bg-violet-500/10 dark:bg-violet-500/12 blur-[140px]" />
    </div>
  );
}
