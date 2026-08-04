import React from 'react';
import { ArrowUp, Zap } from 'lucide-react';
import { BRAND_INFO } from '../data/contentData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Digital Products', href: '#products' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <footer className="bg-[#06070a] text-neutral-400 py-16 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                <Zap className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="font-display font-extrabold text-2xl text-white tracking-tight">
                {BRAND_INFO.name}
              </span>
            </div>

            <p className="text-sm font-light text-neutral-300">
              “{BRAND_INFO.altTagline}”
            </p>

            <div className="text-xs font-mono text-neutral-300">
              Founder: <strong className="text-white font-semibold">{BRAND_INFO.founder}</strong>
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-5">
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block mb-4 font-semibold">
              Navigation
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-medium">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-neutral-300 hover:text-emerald-400 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Back to top button */}
          <div className="md:col-span-2 flex justify-start md:justify-end">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 p-3 rounded-xl bg-neutral-900 border border-white/10 text-xs text-neutral-300 hover:text-white hover:border-emerald-400 transition-all"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4 text-emerald-400" />
            </button>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-300">
          <div>
            © 2026 <strong className="text-white">{BRAND_INFO.name}</strong>. All rights reserved.
          </div>
          <div>
            Primary Brand: <span className="text-emerald-400">{BRAND_INFO.name}</span> • Founder: {BRAND_INFO.founder}
          </div>
        </div>

      </div>
    </footer>
  );
};
