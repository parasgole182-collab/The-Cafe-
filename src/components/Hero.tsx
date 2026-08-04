import React from 'react';
import { Sparkles, Calendar, ShoppingBag, MapPin, Star, Award, Coffee } from 'lucide-react';

interface HeroProps {
  onOpenReservation: () => void;
  onScrollToMenu: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenReservation, onScrollToMenu }) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-neutral-950">
      
      {/* Background Image with Luxury Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1920&auto=format&fit=crop" 
          alt="The Cafe & Rooftop Bhandara" 
          className="w-full h-full object-cover object-center scale-105 animate-pulse duration-[10000ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/90 via-neutral-950/70 to-neutral-950/80 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white py-12">
        
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-medium uppercase tracking-widest mb-6 backdrop-blur-md shadow-lg animate-bounce">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Bhandara’s Premier Luxury Rooftop Café</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight max-w-5xl mx-auto leading-[1.1] mb-6">
          Experience Luxury Dining <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
            Above the City
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-neutral-300 max-w-2xl mx-auto font-light tracking-wide mb-10 leading-relaxed">
          Premium Coffee • Continental Cuisine • Rooftop Experience
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-16">
          <button
            onClick={onOpenReservation}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 font-bold uppercase tracking-wider text-sm shadow-xl hover:brightness-110 transition-all flex items-center justify-center gap-2.5 group"
          >
            <Calendar className="w-4 h-4 text-neutral-950 group-hover:scale-110 transition-transform" />
            <span>Reserve a Table</span>
          </button>

          <button
            onClick={onScrollToMenu}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md font-semibold uppercase tracking-wider text-sm transition-all flex items-center justify-center gap-2.5"
          >
            <ShoppingBag className="w-4 h-4 text-amber-400" />
            <span>Order Online</span>
          </button>
        </div>

        {/* Floating Highlight Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto bg-neutral-900/60 backdrop-blur-md border border-amber-500/20 rounded-2xl p-6 shadow-2xl">
          <div className="flex flex-col items-center justify-center p-3 border-r border-neutral-800 last:border-0">
            <div className="flex items-center gap-1 text-amber-400 font-serif text-2xl font-bold mb-1">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              <span>4.9 / 5.0</span>
            </div>
            <span className="text-xs text-neutral-400 uppercase tracking-wider">Customer Rating</span>
          </div>

          <div className="flex flex-col items-center justify-center p-3 border-r border-neutral-800 last:border-0">
            <div className="text-amber-400 font-serif text-2xl font-bold mb-1">
              360°
            </div>
            <span className="text-xs text-neutral-400 uppercase tracking-wider">Rooftop View</span>
          </div>

          <div className="flex flex-col items-center justify-center p-3 border-r border-neutral-800 last:border-0">
            <div className="text-amber-400 font-serif text-2xl font-bold mb-1">
              50+
            </div>
            <span className="text-xs text-neutral-400 uppercase tracking-wider">Continental Dishes</span>
          </div>

          <div className="flex flex-col items-center justify-center p-3">
            <div className="flex items-center gap-1 text-amber-400 font-serif text-2xl font-bold mb-1">
              <Coffee className="w-5 h-5 text-amber-400" />
              <span>15+</span>
            </div>
            <span className="text-xs text-neutral-400 uppercase tracking-wider">Artisan Coffees</span>
          </div>
        </div>

        {/* Location tag */}
        <div className="mt-8 flex items-center justify-center gap-2 text-neutral-400 text-xs">
          <MapPin className="w-4 h-4 text-amber-500" />
          <span>Main Station Road, Near Civil Lines, Bhandara, Maharashtra 441904</span>
        </div>

      </div>
    </section>
  );
};
