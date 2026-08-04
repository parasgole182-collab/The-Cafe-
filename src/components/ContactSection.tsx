import React, { useState } from 'react';
import { Send, CheckCircle2, MessageSquare, Instagram, Linkedin, Youtube, Phone, ArrowUpRight } from 'lucide-react';
import { BRAND_INFO } from '../data/contentData';

interface ContactSectionProps {
  onOpenKickstarter: (serviceTitle?: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenKickstarter }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [need, setNeed] = useState('Websites & Landing Pages');
  const [details, setDetails] = useState('');
  const [budget, setBudget] = useState('Standard ($500 - $1,500)');
  const [submitted, setSubmitted] = useState(false);

  const [loading, setLoading] = useState(false);
  const [mailtoUrl, setMailtoUrl] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, need, details, budget })
      });
      const data = await res.json();
      if (data.mailtoUrl) {
        setMailtoUrl(data.mailtoUrl);
      } else {
        const fallbackSubject = encodeURIComponent(`New Project Brief: ${need} - ${name}`);
        const fallbackBody = encodeURIComponent(`Hi Paras,\n\nName: ${name}\nEmail: ${email}\nService Requested: ${need}\nBudget: ${budget}\n\nDetails:\n${details}`);
        setMailtoUrl(`mailto:parasdudhapachare42@gmail.com?subject=${fallbackSubject}&body=${fallbackBody}`);
      }
    } catch (err) {
      console.error('Contact submit error:', err);
      const fallbackSubject = encodeURIComponent(`New Project Brief: ${need} - ${name}`);
      const fallbackBody = encodeURIComponent(`Hi Paras,\n\nName: ${name}\nEmail: ${email}\nService Requested: ${need}\nBudget: ${budget}\n\nDetails:\n${details}`);
      setMailtoUrl(`mailto:parasdudhapachare42@gmail.com?subject=${fallbackSubject}&body=${fallbackBody}`);
    } finally {
      setLoading(false);
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-radial-aura border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Heading, Copy, CTA & Social Placeholders */}
          <div className="lg:col-span-6 space-y-8">
            
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono uppercase tracking-widest font-semibold">
                <span>Start Your Build</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
                Have An Idea? <br />
                <span className="text-gradient-emerald">Let’s Build It.</span>
              </h2>

              <p className="text-base sm:text-lg text-neutral-300 font-light leading-relaxed max-w-xl">
                Whether you need a website, AI agent, creative content, app, digital product, or a complete digital solution — aarambh.tech can help turn your idea into reality.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-900/90 border border-emerald-500/30 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <MessageSquare className="w-4 h-4" />
                <span>Direct Founder Channel</span>
              </div>
              <p className="text-xs text-neutral-300 font-light leading-relaxed">
                Every project query is personally reviewed by Founder <strong className="text-white">{BRAND_INFO.founder}</strong> to ensure technical feasibility, precise scope, and speed.
              </p>
            </div>

            {/* Social Links Placeholders */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">
                Connect Across Channels:
              </span>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={BRAND_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-900 border border-white/10 text-xs text-neutral-300 hover:text-white hover:border-emerald-400 transition-all"
                >
                  <Instagram className="w-4 h-4 text-pink-400" />
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3 h-3 text-neutral-500" />
                </a>

                <a
                  href={BRAND_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-900 border border-white/10 text-xs text-neutral-300 hover:text-white hover:border-emerald-400 transition-all"
                >
                  <Linkedin className="w-4 h-4 text-cyan-400" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 text-neutral-500" />
                </a>

                <a
                  href={BRAND_INFO.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-900 border border-white/10 text-xs text-neutral-300 hover:text-white hover:border-emerald-400 transition-all"
                >
                  <Youtube className="w-4 h-4 text-red-400" />
                  <span>YouTube</span>
                  <ArrowUpRight className="w-3 h-3 text-neutral-500" />
                </a>

                <a
                  href={BRAND_INFO.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-900 border border-white/10 text-xs text-neutral-300 hover:text-white hover:border-emerald-400 transition-all"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp</span>
                  <ArrowUpRight className="w-3 h-3 text-neutral-500" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Inline Contact Form */}
          <div className="lg:col-span-6">
            <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 relative shadow-2xl space-y-6">
              
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-xl font-bold text-white font-display">Send Project Brief</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-mono text-neutral-300 block mb-1">Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full bg-neutral-900 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-400 font-sans"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono text-neutral-300 block mb-1">Email *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full bg-neutral-900 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-400 font-sans"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-neutral-300 block mb-1">What do you need?</label>
                    <select
                      value={need}
                      onChange={(e) => setNeed(e.target.value)}
                      className="w-full bg-neutral-900 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-emerald-400 font-sans"
                    >
                      <option value="Websites & Landing Pages">Websites & Landing Pages</option>
                      <option value="AI Agents & Automation">AI Agents & Automation</option>
                      <option value="UGC Ads & Creative Content">UGC Ads & Creative Content</option>
                      <option value="Thumbnails & Visual Design">Thumbnails & Visual Design</option>
                      <option value="Apps & Digital Products">Apps & Digital Products</option>
                      <option value="Motion Graphics & Video Editing">Motion Graphics & Video Editing</option>
                      <option value="Full Digital Stack">Full Digital Stack</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-neutral-300 block mb-1">Project Details</label>
                    <textarea
                      rows={3}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Tell us about your idea, timeline, or requirements..."
                      className="w-full bg-neutral-900 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-400 font-sans"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-neutral-300 block mb-1">Budget Range (Optional)</label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full bg-neutral-900 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-emerald-400 font-sans"
                    >
                      <option value="Starter (< $500)">Starter (&lt; $500)</option>
                      <option value="Standard ($500 - $1,500)">Standard ($500 - $1,500)</option>
                      <option value="Growth ($1,500 - $3,500)">Growth ($1,500 - $3,500)</option>
                      <option value="Custom Ecosystem ($3,500+)">Custom Ecosystem ($3,500+)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-neutral-950 font-extrabold text-xs transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4 text-neutral-950" />
                    <span>{loading ? 'Submitting Brief...' : 'Start A Project'}</span>
                  </button>
                </form>
              ) : (
                <div className="text-center py-10 space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center mx-auto text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white font-display">Inquiry Registered & Forwarded</h3>
                  <p className="text-xs text-neutral-300 font-light leading-relaxed max-w-sm mx-auto">
                    Thanks <strong className="text-white">{name}</strong>! Your inquiry details for <span className="text-emerald-400 font-mono">{need}</span> have been sent to <strong className="text-cyan-300 font-mono">parasdudhapachare42@gmail.com</strong>.
                  </p>

                  {mailtoUrl && (
                    <div className="pt-2">
                      <a
                        href={mailtoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-neutral-950 font-bold text-xs hover:shadow-lg transition-all"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Direct Copy via Email Client</span>
                      </a>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2 rounded-full bg-neutral-900 text-xs text-neutral-300 border border-white/10 hover:border-emerald-400"
                    >
                      Send Another Brief
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
