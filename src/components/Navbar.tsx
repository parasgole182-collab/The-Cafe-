import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, ArrowUpRight, ChevronRight, Zap } from 'lucide-react';
import { BRAND_INFO } from '../data/contentData';

interface NavbarProps {
  onOpenKickstarter: (service?: string) => void;
  onOpenAIAssistant: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenKickstarter, onOpenAIAssistant }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Process', href: '#process' },
    { label: 'Digital Products', href: '#products' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#090a0f]/80 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl shadow-emerald-950/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo & Founder Tag */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="group flex items-center gap-3 focus:outline-none"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 via-teal-500/10 to-cyan-500/20 border border-emerald-500/30 group-hover:border-emerald-400/60 transition-all duration-300">
              <Zap className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full" />
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-xl tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                  {BRAND_INFO.name}
                </span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              </div>
              <span className="block text-[10px] uppercase tracking-widest font-mono text-neutral-400 group-hover:text-neutral-300 transition-colors">
                By Paras Dudhapachare
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-neutral-900/60 border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-xs font-medium text-neutral-300 hover:text-white hover:bg-white/5 px-3 py-1.5 rounded-full transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenAIAssistant}
              className="flex items-center gap-1.5 text-xs font-medium text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 px-3.5 py-2 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/10"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-spin-slow" />
              <span>AI Idea Studio</span>
            </button>

            <button
              onClick={() => onOpenKickstarter()}
              className="relative inline-flex items-center gap-2 text-xs font-bold text-neutral-950 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 px-4 py-2 rounded-full transition-all duration-300 shadow-md shadow-emerald-500/20 hover:shadow-emerald-400/40 hover:scale-[1.02] active:scale-95"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-950" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => onOpenKickstarter()}
              className="text-xs font-semibold text-neutral-950 bg-emerald-400 px-3 py-1.5 rounded-full"
            >
              Start
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-neutral-300 hover:text-white bg-neutral-900 border border-white/10 rounded-xl focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[60px] bg-[#090a0f]/95 backdrop-blur-xl border-b border-white/10 py-6 px-6 shadow-2xl transition-all animate-fadeIn">
          <div className="flex flex-col gap-3">
            <div className="mb-2 pb-2 border-b border-white/10 flex items-center justify-between">
              <span className="text-xs font-mono text-emerald-400">FOUNDED BY PARAS DUDHAPACHARE</span>
              <span className="text-[10px] text-neutral-400 font-mono">aarambh.tech</span>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="flex items-center justify-between text-base font-medium text-neutral-200 hover:text-emerald-400 py-2 border-b border-white/5 transition-colors"
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-neutral-500" />
              </a>
            ))}

            <div className="mt-4 pt-2 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAIAssistant();
                }}
                className="w-full flex items-center justify-center gap-2 text-sm font-medium text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 py-3 rounded-xl"
              >
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>AI Project Strategy Assistant</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenKickstarter();
                }}
                className="w-full flex items-center justify-center gap-2 text-sm font-bold text-neutral-950 bg-gradient-to-r from-emerald-400 to-cyan-400 py-3 rounded-xl shadow-lg shadow-emerald-500/20"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
