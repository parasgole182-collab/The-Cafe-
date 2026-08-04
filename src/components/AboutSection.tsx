import React from 'react';
import { BRAND_INFO } from '../data/contentData';
import { User, Sparkles, Code2, Bot, Video, ArrowUpRight, ShieldCheck } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 relative bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono uppercase tracking-widest font-semibold">
            <span>Leadership & Vision</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            Built By A <span className="text-gradient-emerald">Digital Entrepreneur.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
          
          {/* Founder Profile Card Column */}
          <div className="lg:col-span-5">
            <div className="glass-panel rounded-2xl p-8 border border-emerald-500/40 relative overflow-hidden shadow-2xl space-y-6 text-center group">
              <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

              {/* Profile Graphic Avatar */}
              <div className="relative mx-auto w-32 h-32 rounded-2xl bg-gradient-to-br from-emerald-500/20 via-teal-500/10 to-cyan-500/20 border-2 border-emerald-400/60 p-2 flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full rounded-xl bg-neutral-900 flex flex-col items-center justify-center border border-white/10">
                  <User className="w-12 h-12 text-emerald-400" />
                  <span className="text-[9px] font-mono text-emerald-300 uppercase tracking-widest mt-1">FOUNDER</span>
                </div>
                <div className="absolute -bottom-2 -right-2 p-1.5 rounded-lg bg-emerald-400 text-neutral-950 shadow-lg">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              </div>

              {/* Founder Name & Title */}
              <div className="space-y-1">
                <h3 className="text-2xl font-extrabold text-white font-display">
                  {BRAND_INFO.founder}
                </h3>
                <p className="text-xs font-mono text-emerald-400 font-semibold uppercase tracking-wider">
                  Founder, {BRAND_INFO.name}
                </p>
              </div>

              {/* Expertise Badges */}
              <div className="flex flex-wrap justify-center gap-1.5 pt-2">
                <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300">
                  AI Builder
                </span>
                <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300">
                  Creative Technologist
                </span>
                <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300">
                  Business Builder
                </span>
              </div>

              <div className="pt-4 border-t border-white/10 text-xs font-mono text-neutral-400 italic">
                "{BRAND_INFO.founderQuote}"
              </div>

            </div>
          </div>

          {/* Bio Copy Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-base sm:text-lg text-neutral-200 font-light leading-relaxed">
              <p className="text-white font-medium">
                {BRAND_INFO.aboutBio[0]}
              </p>
              <p className="text-neutral-300">
                {BRAND_INFO.aboutBio[1]}
              </p>
              <p className="text-emerald-300 font-medium">
                {BRAND_INFO.aboutBio[2]}
              </p>
            </div>

            {/* Core Capability Icons Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4">
              <div className="p-3 rounded-xl bg-neutral-900 border border-white/10 flex items-center gap-2 text-xs font-mono text-neutral-300">
                <Code2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Modern Web UI</span>
              </div>
              <div className="p-3 rounded-xl bg-neutral-900 border border-white/10 flex items-center gap-2 text-xs font-mono text-neutral-300">
                <Bot className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>AI Agents</span>
              </div>
              <div className="p-3 rounded-xl bg-neutral-900 border border-white/10 flex items-center gap-2 text-xs font-mono text-neutral-300">
                <Video className="w-4 h-4 text-violet-400 shrink-0" />
                <span>UGC Creatives</span>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-xs font-bold text-neutral-950 bg-emerald-400 hover:bg-emerald-300 px-5 py-3 rounded-full transition-all shadow-md shadow-emerald-500/20"
              >
                <span>Connect with Paras</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
