import React from 'react';
import { ShoppingBag, Box, Globe, Sparkles, Cpu, Layers } from 'lucide-react';
import { DIGITAL_BUSINESS_DATA } from '../data/contentData';
import { BusinessVenture } from '../types';

export const DigitalBusinessSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShoppingBag': return <ShoppingBag className="w-6 h-6 text-emerald-400" />;
      case 'Box': return <Box className="w-6 h-6 text-cyan-400" />;
      case 'Globe': return <Globe className="w-6 h-6 text-violet-400" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-amber-400" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-blue-400" />;
      default: return <Layers className="w-6 h-6 text-emerald-400" />;
    }
  };

  return (
    <section className="py-24 relative bg-radial-aura border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest font-semibold">
            <span>Dual Business Model</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            Building Digital <span className="text-gradient-emerald">Businesses Too.</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-300 font-light leading-relaxed">
            aarambh.tech doesn't just build digital products and systems for others. We also experiment, build, and grow our own online businesses.
          </p>
        </div>

        {/* 5 Venture Visual Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {DIGITAL_BUSINESS_DATA.map((venture: BusinessVenture) => (
            <div
              key={venture.id}
              className={`glass-panel-interactive rounded-2xl p-6 border border-white/10 bg-gradient-to-br ${venture.visualBg} flex flex-col justify-between group`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-black/60 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getIcon(venture.iconName)}
                  </div>

                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-black/60 text-emerald-300 border border-emerald-500/30">
                    {venture.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 font-display group-hover:text-emerald-300 transition-colors">
                  {venture.title}
                </h3>

                <p className="text-xs text-neutral-300 font-light leading-relaxed mb-4">
                  {venture.description}
                </p>
              </div>

              <div className="pt-3 border-t border-white/10 text-[11px] font-mono text-neutral-400">
                In-House Venture // aarambh.tech
              </div>
            </div>
          ))}
        </div>

        {/* Dual Advantage Callout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="p-6 rounded-2xl bg-neutral-900/90 border border-emerald-500/30 space-y-2">
            <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider block">SIDE A: CLIENT SOLUTIONS</span>
            <p className="text-sm text-neutral-200 font-light">
              Building custom websites, AI automation agents, and UGC ad campaigns for businesses, creators, and brands.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-neutral-900/90 border border-cyan-500/30 space-y-2">
            <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider block">SIDE B: PROPRIETARY VENTURES</span>
            <p className="text-sm text-neutral-200 font-light">
              Testing consumer growth hooks, e-commerce drops, and digital product workflows on our own internal brands.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
