import React, { useState } from 'react';
import { Calculator, Check, ArrowRight, Sparkles } from 'lucide-react';

interface InteractiveEstimateCalculatorProps {
  onOpenKickstarter: (serviceTitle?: string, customScope?: string) => void;
}

export const InteractiveEstimateCalculator: React.FC<InteractiveEstimateCalculatorProps> = ({ onOpenKickstarter }) => {
  const [selectedServices, setSelectedServices] = useState<string[]>(['Websites & Landing Pages']);
  const [timeline, setTimeline] = useState<string>('Standard (2-3 Weeks)');

  const serviceOptions = [
    { title: 'Websites & Landing Pages', icon: 'Globe', points: 1 },
    { title: 'AI Agents & Automation', icon: 'Bot', points: 1.5 },
    { title: 'UGC Ads & Content', icon: 'Video', points: 1 },
    { title: 'Thumbnails & Visual Design', icon: 'Palette', points: 0.5 },
    { title: 'Apps & Digital Products', icon: 'Layers', points: 2 },
    { title: 'Motion Graphics & Editing', icon: 'Sparkles', points: 1 }
  ];

  const toggleService = (title: string) => {
    if (selectedServices.includes(title)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter(s => s !== title));
      }
    } else {
      setSelectedServices([...selectedServices, title]);
    }
  };

  const calculateEstimateText = () => {
    const count = selectedServices.length;
    if (count === 1) return { tier: 'Starter Focus Scope', time: '1 to 2 Weeks' };
    if (count <= 3) return { tier: 'Growth Digital Stack', time: '2 to 3 Weeks' };
    return { tier: 'Complete Studio Ecosystem', time: '3 to 4 Weeks' };
  };

  const est = calculateEstimateText();

  return (
    <div className="py-16 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-2xl p-6 sm:p-10 border border-emerald-500/40 relative shadow-2xl space-y-8">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-emerald-400" />
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest font-bold">
                  Interactive Scope Configurator
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white font-display">Configure Your Custom Project Scope</h3>
            </div>
            <span className="text-xs font-mono text-neutral-400 bg-black/60 px-3 py-1.5 rounded-lg border border-white/10">
              aarambh.tech Estimate Matrix
            </span>
          </div>

          <div className="space-y-4">
            <label className="text-xs font-mono text-neutral-300 block uppercase tracking-wider">
              1. Select Required Digital Services:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {serviceOptions.map((opt) => {
                const isChecked = selectedServices.includes(opt.title);
                return (
                  <button
                    key={opt.title}
                    type="button"
                    onClick={() => toggleService(opt.title)}
                    className={`flex items-center justify-between p-3.5 rounded-xl border transition-all text-xs text-left font-medium ${
                      isChecked
                        ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300 font-bold'
                        : 'bg-neutral-900/80 border-white/10 text-neutral-300 hover:border-white/20'
                    }`}
                  >
                    <span>{opt.title}</span>
                    <div className={`w-4 h-4 rounded flex items-center justify-center border ${
                      isChecked ? 'bg-emerald-400 border-emerald-400 text-neutral-950' : 'border-white/20'
                    }`}>
                      {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10">
            <div className="bg-neutral-900 p-4 rounded-xl border border-white/10 space-y-1">
              <span className="text-[11px] font-mono text-neutral-400 uppercase">Configured Tier:</span>
              <div className="text-lg font-bold text-white font-display">{est.tier}</div>
              <p className="text-xs text-emerald-400 font-mono">
                {selectedServices.length} Selected Service Modules
              </p>
            </div>

            <div className="bg-neutral-900 p-4 rounded-xl border border-white/10 space-y-1">
              <span className="text-[11px] font-mono text-neutral-400 uppercase">Estimated Delivery Window:</span>
              <div className="text-lg font-bold text-cyan-300 font-display">{est.time}</div>
              <p className="text-xs text-neutral-400 font-mono">
                Rapid Sprint Execution by Paras Dudhapachare
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <span className="text-xs text-neutral-400 font-mono">
              Ready to convert this scope into an official proposal?
            </span>

            <button
              onClick={() => onOpenKickstarter('Custom Configured Scope', selectedServices.join(', '))}
              className="w-full sm:w-auto flex items-center justify-center gap-2 text-xs font-bold text-neutral-950 bg-gradient-to-r from-emerald-400 to-cyan-400 px-6 py-3 rounded-full hover:shadow-lg hover:shadow-emerald-500/20 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Submit Scope For Fast Review</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
