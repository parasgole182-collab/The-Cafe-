import React from 'react';
import { Globe, Bot, Video, Palette, Layers, Sparkles, ArrowRight, Check } from 'lucide-react';
import { SERVICES_DATA } from '../data/contentData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onOpenKickstarter: (serviceTitle?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenKickstarter }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe': return <Globe className="w-6 h-6 text-emerald-400" />;
      case 'Bot': return <Bot className="w-6 h-6 text-cyan-400" />;
      case 'Video': return <Video className="w-6 h-6 text-violet-400" />;
      case 'Palette': return <Palette className="w-6 h-6 text-amber-400" />;
      case 'Layers': return <Layers className="w-6 h-6 text-blue-400" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-pink-400" />;
      default: return <Globe className="w-6 h-6 text-emerald-400" />;
    }
  };

  return (
    <section id="services" className="py-24 relative bg-neutral-950">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-emerald-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono uppercase tracking-widest font-semibold">
            <span>Capabilities & Services</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            Everything You Need To <span className="text-gradient-emerald">Build Online.</span>
          </h2>
          
          <p className="text-base sm:text-lg text-neutral-300 font-light leading-relaxed">
            One digital partner for websites, AI, content, design, products, and digital growth.
          </p>
        </div>

        {/* 6 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service: ServiceItem) => (
            <div
              key={service.id}
              className="glass-panel-interactive rounded-2xl p-7 flex flex-col justify-between relative group overflow-hidden border border-white/10"
            >
              {/* Subtle Corner Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-400/20 transition-all pointer-events-none" />

              <div>
                {/* Header Badge & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:border-emerald-500/50 transition-all duration-300">
                    {getIcon(service.iconName)}
                  </div>

                  {service.badge && (
                    <span className="text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      {service.badge}
                    </span>
                  )}
                </div>

                {/* Service Title & Description */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors font-display">
                  {service.title}
                </h3>
                
                <p className="text-sm text-neutral-300 font-light leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features List */}
                <div className="space-y-2 mb-8 pt-4 border-t border-white/10">
                  <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider block mb-2">Key Deliverables:</span>
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-neutral-200">
                      <div className="w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 text-emerald-400" />
                      </div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onOpenKickstarter(service.title)}
                className="w-full flex items-center justify-between py-3 px-4 rounded-xl bg-neutral-900 hover:bg-emerald-500 text-white hover:text-neutral-950 font-bold text-xs transition-all duration-300 border border-white/10 hover:border-emerald-400 group/btn"
              >
                <span>{service.ctaText}</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>

            </div>
          ))}
        </div>

        {/* Bottom Banner Note */}
        <div className="mt-16 p-6 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-neutral-900 to-cyan-950/40 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base font-bold text-white font-display">Need a custom combination or full digital transformation?</h4>
            <p className="text-xs text-neutral-300 font-light">
              aarambh.tech seamlessly connects Websites + AI Agents + UGC Ads into a single unified growth stack.
            </p>
          </div>

          <button
            onClick={() => onOpenKickstarter('Full Digital Stack')}
            className="shrink-0 text-xs font-bold text-neutral-950 bg-emerald-400 hover:bg-emerald-300 px-5 py-3 rounded-full transition-all shadow-md shadow-emerald-500/20"
          >
            Custom Project Request
          </button>
        </div>

      </div>
    </section>
  );
};
