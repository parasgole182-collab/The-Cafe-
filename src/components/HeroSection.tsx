import React, { useState } from 'react';
import { ArrowUpRight, Sparkles, Video, Bot, Globe, Layers, Play, CheckCircle2, Terminal, Zap, ShieldCheck } from 'lucide-react';
import { BRAND_INFO } from '../data/contentData';

interface HeroSectionProps {
  onOpenKickstarter: (service?: string) => void;
  onOpenAIAssistant: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenKickstarter, onOpenAIAssistant }) => {
  const [activeTab, setActiveTab] = useState<'motion' | 'ai' | 'web' | 'product'>('motion');
  const [ugcHook, setUgcHook] = useState('Stop scrolling! Here is how AI changes your business in 2026.');
  const [aiChatQuery, setAiChatQuery] = useState('Build an automated lead qualifier for my store.');
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [aiChatResult, setAiChatResult] = useState<string | null>(null);

  const handleSimulateAi = () => {
    setIsAiProcessing(true);
    setAiChatResult(null);
    setTimeout(() => {
      setIsAiProcessing(false);
      setAiChatResult('aarambh.tech AI Agent initialized: 24/7 lead intake, automated instant qualification, calendar sync active.');
    }, 1200);
  };

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center bg-radial-aura overflow-hidden">
      {/* Background Mesh Grid & Glow Circles */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse-glow pointer-events-none" />
      <div className="absolute top-1/3 -right-48 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-glow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Brand Copy & Calls-To-Action */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Availability Badge & Founder Line */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                </span>
                <span>{BRAND_INFO.availability}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-neutral-300 text-xs font-mono">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>Founded by <strong className="text-white font-semibold">{BRAND_INFO.founder}</strong></span>
              </div>
            </div>

            {/* Small Label */}
            <div className="text-xs font-mono tracking-widest text-emerald-400 uppercase font-semibold">
              aarambh.tech — Digital Technology & Creative Solutions
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08] font-display">
              From Idea To <br />
              <span className="text-gradient-emerald">Digital Reality.</span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl font-light">
              {BRAND_INFO.heroDesc}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={() => onOpenKickstarter()}
                className="group relative inline-flex items-center justify-center gap-2.5 text-sm font-extrabold text-neutral-950 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 px-7 py-4 rounded-full transition-all duration-300 shadow-xl shadow-emerald-500/25 hover:shadow-emerald-400/40 hover:scale-[1.02] active:scale-95"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4 text-neutral-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-neutral-900/80 hover:bg-neutral-800 border border-white/15 px-6 py-4 rounded-full transition-all duration-300 hover:border-emerald-500/40"
              >
                <span>Explore Services</span>
              </a>

              <button
                onClick={onOpenAIAssistant}
                className="inline-flex items-center justify-center gap-2 text-xs font-mono text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 px-4 py-4 rounded-full transition-all duration-300"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>AI Scope Generator</span>
              </button>
            </div>

            {/* Key Capabilities Pills */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-neutral-400 font-mono">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Websites</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" /> AI Systems</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-400" /> UGC Ads</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Thumbnails</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" /> Apps</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-400" /> Motion Graphics</span>
            </div>

          </div>

          {/* Right Column: Futuristic Digital Workspace & Interactive UGC/AI Engine Preview */}
          <div className="lg:col-span-5">
            <div className="glass-panel rounded-2xl border border-white/10 p-4 sm:p-6 relative shadow-2xl overflow-hidden group">
              
              {/* Header Tabs */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-[11px] font-mono text-neutral-400">aarambh.tech // Studio Engine</span>
                </div>
                <div className="flex items-center gap-1 bg-neutral-900/80 p-1 rounded-lg border border-white/10 text-[10px] font-mono">
                  <span className="px-1.5 py-0.5 rounded text-emerald-400 bg-emerald-500/10">v2026.4</span>
                </div>
              </div>

              {/* Tab Selector Buttons */}
              <div className="grid grid-cols-4 gap-1 p-1 bg-neutral-900/90 rounded-xl mb-4 text-xs font-mono">
                <button
                  onClick={() => setActiveTab('motion')}
                  className={`flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg transition-all ${
                    activeTab === 'motion' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <Video className="w-3 h-3" />
                  <span className="hidden sm:inline">UGC Motion</span>
                </button>
                <button
                  onClick={() => setActiveTab('ai')}
                  className={`flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg transition-all ${
                    activeTab === 'ai' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <Bot className="w-3 h-3" />
                  <span className="hidden sm:inline">AI Agent</span>
                </button>
                <button
                  onClick={() => setActiveTab('web')}
                  className={`flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg transition-all ${
                    activeTab === 'web' ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <Globe className="w-3 h-3" />
                  <span className="hidden sm:inline">Web UI</span>
                </button>
                <button
                  onClick={() => setActiveTab('product')}
                  className={`flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg transition-all ${
                    activeTab === 'product' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <Layers className="w-3 h-3" />
                  <span className="hidden sm:inline">Product</span>
                </button>
              </div>

              {/* Tab Content Display */}
              <div className="space-y-4">

                {/* TAB 1: UGC MOTION GRAPHICS SIMULATOR */}
                {activeTab === 'motion' && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-neutral-900 border border-emerald-500/30 p-4 flex flex-col justify-between group/video">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-emerald-950/20 to-transparent pointer-events-none" />
                      
                      {/* Top Badges */}
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                          REC 4K UGC
                        </span>
                        <span className="text-[10px] font-mono text-emerald-400">FPS: 60 • Motion Kinetics</span>
                      </div>

                      {/* UGC Overlay Text Hook */}
                      <div className="relative z-10 text-center py-4 my-auto">
                        <span className="inline-block px-3 py-1 bg-black/80 text-yellow-300 font-extrabold text-sm sm:text-base tracking-wide uppercase border border-yellow-400/40 shadow-lg animate-bounce">
                          {ugcHook}
                        </span>
                        <p className="mt-2 text-[11px] font-mono text-neutral-300 text-shadow">
                          [ Kinetic Text Overlay • Dynamic Subtitles • Ad Conversion Hook ]
                        </p>
                      </div>

                      {/* Bottom Controls */}
                      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-neutral-400">
                        <div className="flex items-center gap-2">
                          <Play className="w-3 h-3 text-emerald-400 fill-emerald-400" />
                          <span>00:14 / 00:30</span>
                        </div>
                        <span className="text-emerald-300">aarambh.tech UGC Creative</span>
                      </div>
                    </div>

                    {/* Interactive Hook Tester */}
                    <div className="bg-neutral-900/80 p-3 rounded-xl border border-white/10 space-y-2">
                      <label className="text-[11px] font-mono text-neutral-300 block">Test Custom UGC Ad Hook:</label>
                      <input
                        type="text"
                        value={ugcHook}
                        onChange={(e) => setUgcHook(e.target.value)}
                        className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-emerald-300 focus:outline-none focus:border-emerald-400 font-sans"
                        placeholder="Type hook text..."
                      />
                    </div>
                  </div>
                )}

                {/* TAB 2: AI AGENT SYSTEM SIMULATOR */}
                {activeTab === 'ai' && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="bg-neutral-900 rounded-xl p-4 border border-cyan-500/30 space-y-3 font-mono text-xs">
                      <div className="flex items-center justify-between text-[11px] text-cyan-400 border-b border-white/10 pb-2">
                        <span className="flex items-center gap-1.5"><Bot className="w-3.5 h-3.5" /> Gemini AI Business Agent</span>
                        <span className="text-emerald-400">STATUS: ONLINE</span>
                      </div>

                      <div className="bg-black/60 p-2.5 rounded-lg border border-white/5 space-y-1">
                        <span className="text-neutral-400 text-[10px] block">Client Request:</span>
                        <p className="text-white text-xs">{aiChatQuery}</p>
                      </div>

                      <button
                        onClick={handleSimulateAi}
                        disabled={isAiProcessing}
                        className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs transition-all font-semibold"
                      >
                        {isAiProcessing ? (
                          <>
                            <Zap className="w-3.5 h-3.5 animate-spin" />
                            <span>Simulating AI Workflow...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Run AI Support Simulator</span>
                          </>
                        )}
                      </button>

                      {aiChatResult && (
                        <div className="bg-emerald-950/40 p-2.5 rounded-lg border border-emerald-500/40 text-emerald-300 text-xs animate-fadeIn space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block">AI Output Action:</span>
                          <p>{aiChatResult}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* TAB 3: WEB & APP UI MOCKUP */}
                {activeTab === 'web' && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="bg-neutral-900 rounded-xl p-4 border border-teal-500/30 space-y-3 text-xs">
                      <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono text-teal-400">
                        <span>Web Platform Architecture</span>
                        <span className="text-emerald-400">PERFORMANCE: 100/100</span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-center">
                        <div className="bg-black/60 p-2 rounded-lg border border-white/5">
                          <div className="text-lg font-bold text-white font-display">0.4s</div>
                          <div className="text-[10px] text-neutral-400 font-mono">FCP Speed</div>
                        </div>
                        <div className="bg-black/60 p-2 rounded-lg border border-white/5">
                          <div className="text-lg font-bold text-emerald-400 font-display">99.9%</div>
                          <div className="text-[10px] text-neutral-400 font-mono">Uptime</div>
                        </div>
                      </div>

                      <div className="bg-black/70 p-3 rounded-lg border border-white/10 font-mono text-[11px] text-neutral-300 space-y-1">
                        <div className="text-emerald-400">$ npm run build --aarambh</div>
                        <div className="text-neutral-400">✓ Modern React + Tailwind CSS compiled</div>
                        <div className="text-neutral-400">✓ Gemini AI API server proxy connected</div>
                        <div className="text-neutral-400">✓ Glassmorphic design & responsive grid active</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 4: DIGITAL PRODUCT HUB */}
                {activeTab === 'product' && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="bg-neutral-900 rounded-xl p-4 border border-indigo-500/30 space-y-3 text-xs">
                      <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono text-indigo-400">
                        <span>aarambh.tech Digital Products</span>
                        <span className="text-neutral-400">Ecosystem Hub</span>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between bg-black/60 p-2 rounded-lg border border-white/5">
                          <span className="text-neutral-200 font-medium">AI Automation Blueprint</span>
                          <span className="text-emerald-400 font-mono font-bold">Ready</span>
                        </div>
                        <div className="flex items-center justify-between bg-black/60 p-2 rounded-lg border border-white/5">
                          <span className="text-neutral-200 font-medium">UGC Ad Script Hook Vault</span>
                          <span className="text-emerald-400 font-mono font-bold">Ready</span>
                        </div>
                        <div className="flex items-center justify-between bg-black/60 p-2 rounded-lg border border-white/5">
                          <span className="text-neutral-200 font-medium">Dark Luxury Design Kit</span>
                          <span className="text-emerald-400 font-mono font-bold">Ready</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* Bottom Card Footer */}
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-neutral-400 font-mono">
                <span className="flex items-center gap-1">
                  <Terminal className="w-3 h-3 text-emerald-400" />
                  aarambh.tech Core
                </span>
                <button
                  onClick={() => onOpenKickstarter()}
                  className="text-emerald-300 hover:text-emerald-200 font-semibold flex items-center gap-1 group/link"
                >
                  <span>Build with us</span>
                  <ArrowUpRight className="w-3 h-3 group-hover/link:translate-x-0.5 transition-transform" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
