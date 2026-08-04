import React, { useState } from 'react';
import { Coffee, Instagram, Facebook, Twitter, Youtube, MapPin, Phone, Mail, Send, Check } from 'lucide-react';

export const FooterCafe: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setNewsletterEmail('');
    }, 3000);
  };

  return (
    <footer className="bg-neutral-950 text-neutral-300 pt-20 pb-12 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
                <Coffee className="w-5 h-5" />
              </div>
              <div>
                <div className="font-serif font-bold text-lg text-white tracking-wide uppercase">
                  THE CAFE <span className="text-amber-400">&</span> ROOFTOP
                </div>
                <div className="text-[10px] tracking-widest text-amber-400 uppercase font-medium">
                  Bhandara, Maharashtra
                </div>
              </div>
            </div>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              Bhandara’s premier luxury café and open-air rooftop dining destination. Premium coffee, continental cuisine, and unforgettable moments.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:bg-amber-600 hover:text-white hover:border-amber-600 transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:bg-amber-600 hover:text-white hover:border-amber-600 transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:bg-amber-600 hover:text-white hover:border-amber-600 transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:bg-amber-600 hover:text-white hover:border-amber-600 transition-all">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-white text-base mb-6 tracking-wide">Quick Links</h4>
            <ul className="space-y-3 text-xs font-light">
              <li><a href="#home" className="hover:text-amber-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-amber-400 transition-colors">About Our Café</a></li>
              <li><a href="#menu" className="hover:text-amber-400 transition-colors">Digital Menu</a></li>
              <li><a href="#rooftop" className="hover:text-amber-400 transition-colors">Rooftop Experience</a></li>
              <li><a href="#offers" className="hover:text-amber-400 transition-colors">Special Offers</a></li>
              <li><a href="#reviews" className="hover:text-amber-400 transition-colors">Customer Reviews</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">Contact & Location</a></li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-serif font-bold text-white text-base mb-6 tracking-wide">Opening Hours</h4>
            <div className="space-y-3 text-xs font-light text-neutral-400">
              <p><strong className="text-white">Monday - Thursday:</strong> 11:00 AM – 11:00 PM</p>
              <p><strong className="text-white">Friday - Sunday:</strong> 11:00 AM – 11:30 PM</p>
              <p className="pt-2 text-amber-400 font-medium">Rooftop Seating Open Daily from 4:00 PM onwards.</p>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif font-bold text-white text-base mb-6 tracking-wide">Stay Updated</h4>
            <p className="text-xs text-neutral-400 font-light mb-4">
              Subscribe to receive weekly specials, happy hour alerts, and exclusive event invitations.
            </p>
            {subscribed ? (
              <div className="p-3 rounded-xl bg-emerald-950/50 border border-emerald-800 text-emerald-300 text-xs flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Subscribed successfully!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white focus:outline-none focus:border-amber-500"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-amber-600 text-neutral-950 font-bold uppercase tracking-wider text-xs hover:bg-amber-500 transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Subscribe</span>
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div>
            © {new Date().getFullYear()} THE CAFE & ROOFTOP, Bhandara, Maharashtra. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-neutral-400 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-neutral-400 transition-colors">Terms of Service</a>
            <a href="#admin" className="hover:text-neutral-400 transition-colors">Admin Portal</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
