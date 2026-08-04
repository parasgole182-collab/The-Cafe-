import React from 'react';
import { Layers, Brain, Zap, TrendingUp, Sparkles } from 'lucide-react';
import { WHY_US_CARDS } from '../data/contentData';
import { FeatureCard } from '../types';

export const WhyUsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layers': return <Layers className="w-6 h-6 text-emerald-400" />;
      case 'Brain': return <Brain className="w-6 h-6 text-cyan-400" />;
      case 'Zap': return <Zap className="w-6 h-6 text-amber-400" />;
      case 'TrendingUp': return <TrendingUp className="w-6 h-6 text-violet-400" />;
      default: return <Sparkles className="w-6 h-6 text-emerald-400" />;
    }
  };

  return (
    <section className="py-24 relative bg-radial-aura border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono uppercase tracking-widest font-semibold">
            <span>Competitive Advantage</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            Why Work With <span className="text-gradient-emerald">aarambh.tech?</span>
          </h2>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {WHY_US_CARDS.map((card: FeatureCard, idx: number) => (
            <div
              key={idx}
              className="glass-panel-interactive rounded-2xl p-6 border border-white/10 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {getIcon(card.iconName)}
                </div>

                <h3 className="text-lg font-bold text-white mb-2 font-display group-hover:text-emerald-300 transition-colors">
                  {card.title}
                </h3>

                <p className="text-xs text-neutral-300 font-light leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-white/10 text-[10px] font-mono text-neutral-400">
                0{idx + 1} // Value Pillar
              </div>
            </div>
          ))}
        </div>

        {/* Highlight Philosophy Box */}
        <div className="max-w-3xl mx-auto p-8 rounded-2xl bg-gradient-to-r from-emerald-950/60 via-neutral-900 to-cyan-950/60 border border-emerald-500/40 text-center space-y-3 shadow-2xl">
          <Sparkles className="w-6 h-6 text-emerald-400 mx-auto animate-spin-slow" />
          <p className="text-lg sm:text-2xl font-extrabold text-white leading-relaxed font-display">
            “We don’t just focus on how something looks. We think about how it works, who it is for, and how it can help the business grow.”
          </p>
          <span className="text-xs font-mono text-emerald-300 block uppercase tracking-wider">
            — Paras Dudhapachare, Founder aarambh.tech
          </span>
        </div>

      </div>
    </section>
  );
};
