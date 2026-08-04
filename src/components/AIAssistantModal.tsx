import React, { useState } from 'react';
import { X, Sparkles, Send, Bot, CheckCircle2, ArrowRight } from 'lucide-react';
import { generateProjectStrategy, StrategyResponse } from '../utils/aiStrategy';

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenKickstarter: (serviceTitle?: string, ideaDesc?: string) => void;
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({ isOpen, onClose, onOpenKickstarter }) => {
  const [userIdea, setUserIdea] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<StrategyResponse | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userIdea.trim()) return;

    setIsLoading(true);
    setResult(null);

    try {
      const res = await generateProjectStrategy(userIdea);
      setResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel max-w-2xl w-full rounded-2xl border border-cyan-500/40 p-6 sm:p-8 relative space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white bg-neutral-900 border border-white/10 rounded-full"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Gemini AI Studio Advisor</span>
          </div>
          <h3 className="text-2xl font-bold text-white font-display">aarambh.tech Idea-to-Reality Generator</h3>
          <p className="text-xs text-neutral-300 font-light">
            Describe your idea, product, or business goal in plain Hindi/English and receive an instant technical blueprint.
          </p>
        </div>

        <form onSubmit={handleGenerate} className="space-y-4">
          <div>
            <label className="text-xs font-mono text-neutral-300 block mb-2">
              Your Idea / Concept:
            </label>
            <textarea
              value={userIdea}
              onChange={(e) => setUserIdea(e.target.value)}
              placeholder="e.g. I want an AI chatbot support bot for my online clothing store with video reels and a dark luxury website..."
              rows={3}
              className="w-full bg-neutral-900 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-400 font-sans"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || !userIdea.trim()}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-neutral-950 font-bold text-xs transition-all disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Bot className="w-4 h-4 animate-spin" />
                <span>Analyzing & Generating Strategy...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Generate Digital Execution Strategy</span>
              </>
            )}
          </button>
        </form>

        {result && (
          <div className="space-y-4 pt-4 border-t border-white/10 animate-fadeIn text-xs">
            <div className="p-4 rounded-xl bg-neutral-900 border border-cyan-500/30 space-y-2">
              <span className="font-mono text-cyan-400 font-bold uppercase block text-[10px]">
                Recommended Execution Blueprint:
              </span>
              <p className="text-neutral-200 leading-relaxed font-light">{result.strategy}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-neutral-900 p-3 rounded-xl border border-white/10">
                <span className="font-mono text-emerald-400 text-[10px] uppercase font-bold block mb-1">
                  Primary Services Needed:
                </span>
                <ul className="space-y-1 text-neutral-300">
                  {result.recommendedServices?.map((s, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-neutral-900 p-3 rounded-xl border border-white/10">
                <span className="font-mono text-cyan-400 text-[10px] uppercase font-bold block mb-1">
                  Timeline Estimate:
                </span>
                <span className="text-sm font-bold text-white font-display block">
                  {result.estimatedTimeline}
                </span>
                <span className="text-[10px] text-neutral-400 font-mono block mt-1">
                  Supervised by Paras Dudhapachare
                </span>
              </div>
            </div>

            {result.roadmap && result.roadmap.length > 0 && (
              <div className="bg-neutral-900/80 p-3 rounded-xl border border-white/10 space-y-2">
                <span className="font-mono text-neutral-400 text-[10px] uppercase block font-bold">
                  Roadmap Phases:
                </span>
                {result.roadmap.map((item, i) => (
                  <div key={i} className="text-[11px] text-neutral-300 flex items-start gap-2">
                    <span className="font-mono text-emerald-400 font-bold">{i + 1}.</span>
                    <div>
                      <span className="font-semibold text-white block">{item.phase}</span>
                      <span className="font-light text-neutral-400">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => {
                onClose();
                onOpenKickstarter('AI Recommended Strategy', `Strategy: ${result.strategy}`);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-neutral-950 font-bold transition-all"
            >
              <span>Build This Strategy With aarambh.tech</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
