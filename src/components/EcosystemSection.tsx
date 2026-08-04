import React, { useState } from 'react';
import { Globe, Bot, Zap, Palette, Smartphone, Box, ShoppingBag, ArrowDown, Sparkles, CheckCircle2 } from 'lucide-react';
import { ECOSYSTEM_NODES } from '../data/contentData';
import { EcosystemNode } from '../types';

export const EcosystemSection: React.FC = () => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('ai');

  const selectedNode = ECOSYSTEM_NODES.find(n => n.id === selectedNodeId) || ECOSYSTEM_NODES[0];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe': return <Globe className="w-5 h-5 text-emerald-400" />;
      case 'Bot': return <Bot className="w-5 h-5 text-cyan-400" />;
      case 'Zap': return <Zap className="w-5 h-5 text-violet-400" />;
      case 'Palette': return <Palette className="w-5 h-5 text-amber-400" />;
      case 'Smartphone': return <Smartphone className="w-5 h-5 text-emerald-300" />;
      case 'Box': return <Box className="w-5 h-5 text-blue-400" />;
      case 'ShoppingBag': return <ShoppingBag className="w-5 h-5 text-rose-400" />;
      default: return <Globe className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section id="capabilities" className="py-24 relative bg-radial-aura border-y border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Integrated Studio Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            One Digital Studio. <br />
            <span className="text-gradient-emerald">Multiple Digital Capabilities.</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-300 font-light leading-relaxed">
            Instead of working with multiple people for your website, AI system, content, design, and digital products — aarambh.tech brings multiple digital capabilities together under one roof.
          </p>
        </div>

        {/* Visual Ecosystem Connected Flow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Interactive Connected Nodes Column */}
          <div className="lg:col-span-7 space-y-3">
            <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-2 flex items-center justify-between">
              <span>Interactive Digital Flow (Click any node)</span>
              <span className="text-emerald-400">7 Connected Engines</span>
            </div>

            <div className="space-y-2">
              {ECOSYSTEM_NODES.map((node: EcosystemNode, idx: number) => {
                const isSelected = node.id === selectedNodeId;
                return (
                  <React.Fragment key={node.id}>
                    <button
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-300 border ${
                        isSelected
                          ? 'bg-neutral-900 border-emerald-500/60 shadow-lg shadow-emerald-500/15 scale-[1.01]'
                          : 'bg-neutral-950/60 hover:bg-neutral-900/80 border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center bg-neutral-900 border ${
                          isSelected ? 'border-emerald-400' : 'border-white/10'
                        }`}>
                          {getIcon(node.iconName)}
                        </div>
                        <div className="text-left">
                          <span className={`text-sm font-bold block ${isSelected ? 'text-emerald-300' : 'text-white'}`}>
                            {node.label}
                          </span>
                          <span className="text-[11px] font-mono text-neutral-400">
                            {node.subtitle}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {isSelected && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            Active Focus
                          </span>
                        )}
                        <CheckCircle2 className={`w-4 h-4 ${isSelected ? 'text-emerald-400' : 'text-neutral-600'}`} />
                      </div>
                    </button>

                    {idx < ECOSYSTEM_NODES.length - 1 && (
                      <div className="flex justify-center py-0.5">
                        <ArrowDown className="w-3.5 h-3.5 text-neutral-600 animate-bounce" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Node Active Capability Deep-Dive Column */}
          <div className="lg:col-span-5">
            <div className="glass-panel rounded-2xl p-8 border border-white/10 space-y-6 relative overflow-hidden shadow-2xl">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-emerald-500/40 flex items-center justify-center">
                  {getIcon(selectedNode.iconName)}
                </div>
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 block">Ecosystem Engine</span>
                  <h3 className="text-xl font-bold text-white font-display">{selectedNode.label}</h3>
                </div>
              </div>

              <p className="text-sm text-neutral-300 font-light leading-relaxed">
                {selectedNode.description}
              </p>

              <div className="p-4 rounded-xl bg-neutral-900/90 border border-white/10 space-y-3 font-mono text-xs text-neutral-300">
                <span className="text-cyan-400 font-bold block uppercase text-[10px] tracking-wider">How aarambh.tech connects this:</span>
                <p>
                  We don't build {selectedNode.label} in isolation. We link it directly to your website conversion, automated AI support, and viral UGC content strategy.
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2">
                <div className="text-[11px] font-mono text-neutral-400">Integrated Studio Stack:</div>
                <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
                  <span className="px-2 py-1 rounded bg-white/5 border border-white/10 text-neutral-300">Fast Deployment</span>
                  <span className="px-2 py-1 rounded bg-white/5 border border-white/10 text-neutral-300">Zero Fragmented Vendors</span>
                  <span className="px-2 py-1 rounded bg-white/5 border border-white/10 text-neutral-300">Unified Quality Standard</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Strong Statement Banner */}
        <div className="mt-16 text-center max-w-3xl mx-auto p-8 rounded-2xl bg-neutral-900/90 border border-emerald-500/30 space-y-2">
          <p className="text-lg sm:text-xl font-extrabold text-white tracking-wide font-display">
            “From idea to execution, <span className="text-gradient-emerald">aarambh.tech</span> helps build the digital side of your business.”
          </p>
          <span className="text-xs font-mono text-neutral-400 block">Founded by Paras Dudhapachare • Complete Digital Execution</span>
        </div>

      </div>
    </section>
  );
};
