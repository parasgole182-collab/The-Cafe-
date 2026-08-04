import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/contentData';
import { Check, ArrowRight } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  return (
    <section id="process" className="py-24 relative bg-radial-aura border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono uppercase tracking-widest font-semibold">
            <span>Development Blueprint</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            How We Build <span className="text-gradient-emerald">Something Great.</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-300 font-light leading-relaxed">
            A structured, transparent 4-step execution model designed for speed, clarity, and precision.
          </p>
        </div>

        {/* 4 Step Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = activeStepIndex === idx;
            return (
              <div
                key={step.step}
                onClick={() => setActiveStepIndex(idx)}
                className={`glass-panel-interactive rounded-2xl p-6 cursor-pointer border transition-all duration-300 flex flex-col justify-between ${
                  isActive
                    ? 'bg-neutral-900 border-emerald-500/60 shadow-xl shadow-emerald-500/15 ring-1 ring-emerald-500/30'
                    : 'bg-neutral-950/60 border-white/10 hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-3xl font-extrabold text-gradient-emerald">
                      {step.step}
                    </span>
                    {isActive && (
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 font-display">
                    {step.title}
                  </h3>

                  <p className="text-xs text-neutral-300 font-light leading-relaxed mb-4">
                    {step.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-neutral-400">
                  <span>Step {step.step} / 04</span>
                  <span className={isActive ? 'text-emerald-400 font-bold' : 'text-neutral-500'}>
                    {isActive ? 'Selected' : 'View Details'}
                  </span>
                </div>

              </div>
            );
          })}
        </div>

        {/* Selected Step Deep Dive Banner */}
        <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-emerald-500/30 space-y-4 max-w-4xl mx-auto">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest block">
                Deep Dive // Step {PROCESS_STEPS[activeStepIndex].step}
              </span>
              <h4 className="text-2xl font-bold text-white font-display">
                {PROCESS_STEPS[activeStepIndex].title} Phase Breakdown
              </h4>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-neutral-400">
              <span>aarambh.tech Standard</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {PROCESS_STEPS[activeStepIndex].details.map((detail, dIdx) => (
              <div key={dIdx} className="bg-neutral-900/90 p-4 rounded-xl border border-white/10 flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-emerald-400" />
                </div>
                <span className="text-xs text-neutral-200 font-light leading-relaxed">{detail}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
