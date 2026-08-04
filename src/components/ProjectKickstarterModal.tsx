import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, Zap } from 'lucide-react';
import { BRAND_INFO } from '../data/contentData';

interface ProjectKickstarterModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
  initialDesc?: string;
}

export const ProjectKickstarterModal: React.FC<ProjectKickstarterModalProps> = ({
  isOpen,
  onClose,
  initialService = 'Websites & Landing Pages',
  initialDesc = ''
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(initialService);
  const [details, setDetails] = useState(initialDesc);
  const [budget, setBudget] = useState('Standard ($500 - $1,500)');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mailtoUrl, setMailtoUrl] = useState('');

  useEffect(() => {
    if (initialService) setService(initialService);
    if (initialDesc) setDetails(initialDesc);
  }, [initialService, initialDesc]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, service, details, budget })
      });
      const data = await res.json();
      if (data.mailtoUrl) {
        setMailtoUrl(data.mailtoUrl);
      } else {
        const fallbackSubject = encodeURIComponent(`Project Kickstarter Request: ${service} - ${name}`);
        const fallbackBody = encodeURIComponent(`Hi Paras,\n\nName: ${name}\nEmail: ${email}\nService Requested: ${service}\nBudget: ${budget}\n\nProject Details:\n${details}`);
        setMailtoUrl(`mailto:parasdudhapachare42@gmail.com?subject=${fallbackSubject}&body=${fallbackBody}`);
      }
    } catch (err) {
      console.error('Kickstarter submit error:', err);
      const fallbackSubject = encodeURIComponent(`Project Kickstarter Request: ${service} - ${name}`);
      const fallbackBody = encodeURIComponent(`Hi Paras,\n\nName: ${name}\nEmail: ${email}\nService Requested: ${service}\nBudget: ${budget}\n\nProject Details:\n${details}`);
      setMailtoUrl(`mailto:parasdudhapachare42@gmail.com?subject=${fallbackSubject}&body=${fallbackBody}`);
    } finally {
      setLoading(false);
      setSubmitted(true);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setDetails('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel max-w-xl w-full rounded-2xl border border-emerald-500/40 p-6 sm:p-8 relative space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white bg-neutral-900 border border-white/10 rounded-full"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <>
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold">
                <Zap className="w-3.5 h-3.5" />
                <span>Project Kickstarter</span>
              </div>
              <h3 className="text-2xl font-bold text-white font-display">Start a Project with {BRAND_INFO.name}</h3>
              <p className="text-xs text-neutral-300 font-light">
                Direct submission to Founder <strong className="text-white">{BRAND_INFO.founder}</strong>. Fast response within 24 hours.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-mono text-neutral-300 block mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Paras Dudhapachare"
                  className="w-full bg-neutral-900 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-400 font-sans"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-neutral-300 block mb-1">Your Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="paras@example.com"
                  className="w-full bg-neutral-900 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-400 font-sans"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-neutral-300 block mb-1">What do you need?</label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-neutral-900 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-emerald-400 font-sans"
                >
                  <option value="Websites & Landing Pages">Websites & Landing Pages</option>
                  <option value="AI Agents & Automation">AI Agents & Automation</option>
                  <option value="UGC Ads & Creative Content">UGC Ads & Creative Content</option>
                  <option value="Thumbnails & Visual Design">Thumbnails & Visual Design</option>
                  <option value="Apps & Digital Products">Apps & Digital Products</option>
                  <option value="Motion Graphics & Video Editing">Motion Graphics & Video Editing</option>
                  <option value="Full Digital Stack">Full Digital Stack (Multiple Capabilities)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-mono text-neutral-300 block mb-1">Project Details & Vision</label>
                <textarea
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  rows={3}
                  placeholder="Briefly describe your goals, brand, or idea..."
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
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-neutral-950 font-extrabold text-xs transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50"
              >
                <Send className="w-4 h-4 text-neutral-950" />
                <span>{loading ? 'Submitting Request...' : 'Submit Project Request'}</span>
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-8 space-y-4 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-bold text-white font-display">Project Brief Registered & Forwarded!</h3>

            <p className="text-xs text-neutral-300 font-light max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-white">{name}</strong>. Your project brief for <span className="text-cyan-300 font-mono">{service}</span> has been logged and sent to <strong className="text-emerald-400 font-mono">parasdudhapachare42@gmail.com</strong>.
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
                  <span>Send Direct Email Copy Now</span>
                </a>
              </div>
            )}

            <div className="pt-2">
              <button
                onClick={resetForm}
                className="px-6 py-2.5 rounded-full bg-neutral-900 border border-white/10 text-xs font-bold text-white hover:border-emerald-400 transition-all"
              >
                Done
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
