import React from 'react';
import { BRAND_INFO } from '../data/contentData';
import { Sparkles } from 'lucide-react';

export const FounderSignatureSection: React.FC = () => {
  return (
    <section className="py-16 relative bg-neutral-950 border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
        <Sparkles className="w-5 h-5 text-emerald-400 mx-auto animate-pulse" />
        
        <p className="text-xl sm:text-2xl font-serif italic text-neutral-300 font-light tracking-wide">
          “{BRAND_INFO.founderQuote}”
        </p>

        <div className="pt-2 space-y-0.5">
          <span className="block font-display font-bold text-lg text-white">
            {BRAND_INFO.founder}
          </span>
          <span className="block font-mono text-xs text-emerald-400 uppercase tracking-widest">
            Founder — {BRAND_INFO.name}
          </span>
        </div>
      </div>
    </section>
  );
};
