import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, Sparkles, CheckCircle } from 'lucide-react';

export const ContactCafe: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 bg-[#fbfbf9] text-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-700 text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Get in Touch</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight mb-6">
            Visit Us in <span className="text-amber-600">Bhandara</span>
          </h2>
          <p className="text-neutral-600 text-base sm:text-lg font-light leading-relaxed">
            Have questions about private events, rooftop bookings, or catering? We would love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Contact Details & Map Card */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-2xl border border-neutral-200 shadow-sm space-y-6">
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-lg mb-1">Our Location</h4>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Main Station Road, Near Civil Lines, Bhandara, Maharashtra 441904
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-lg mb-1">Phone / WhatsApp</h4>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light">
                    +91 98765 43210 / +91 91234 56789
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-lg mb-1">Email Address</h4>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light">
                    hello@thecaferooftopbhandara.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-lg mb-1">Opening Hours</h4>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light">
                    Monday – Sunday: 11:00 AM – 11:30 PM
                  </p>
                </div>
              </div>

            </div>

            {/* Google Map Embedded Placeholder */}
            <div className="rounded-2xl overflow-hidden border border-neutral-200 shadow-sm h-64 relative bg-neutral-200">
              <iframe
                title="Bhandara Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.3542!2d79.6500!3d21.1667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDEwJzAwLjAiTiA3OcKwMzknMDAuMCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
              />
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-neutral-200 shadow-sm">
            <h3 className="font-serif text-2xl font-bold mb-2">Send Us a Message</h3>
            <p className="text-xs sm:text-sm text-neutral-500 mb-8">We usually respond within 30 minutes during opening hours.</p>

            {submitted ? (
              <div className="py-16 text-center">
                <CheckCircle className="w-16 h-16 text-emerald-600 mx-auto mb-4" />
                <h4 className="font-serif font-bold text-xl mb-2">Message Received!</h4>
                <p className="text-xs sm:text-sm text-neutral-500">Thank you for contacting THE CAFE & ROOFTOP. Our manager will reach out shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-amber-600 bg-neutral-50/50"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-amber-600 bg-neutral-50/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-amber-600 bg-neutral-50/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2">Your Message / Special Inquiry</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your event, table booking, or feedback..."
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-amber-600 bg-neutral-50/50"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-neutral-900 text-white font-bold uppercase tracking-wider text-xs hover:bg-amber-600 transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  <Send className="w-4 h-4 text-amber-400" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
