import React from 'react';
import { Sun, Sparkles, Heart, Star, Calendar } from 'lucide-react';

interface RooftopProps {
  onOpenReservation: () => void;
}

export const RooftopExperience: React.FC<RooftopProps> = ({ onOpenReservation }) => {
  return (
    <section id="rooftop" className="py-24 bg-neutral-950 text-white relative overflow-hidden">
      
      {/* Background glow & overlay */}
      <div className="absolute inset-0 opacity-40">
        <img 
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1920&auto=format&fit=crop" 
          alt="Rooftop Ambiance" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-neutral-950" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-6">
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              <span>Open-Air Luxury Skyline</span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight mb-6">
              Bhandara’s Premier <br />
              <span className="text-amber-400">Rooftop Experience</span>
            </h2>

            <p className="text-neutral-300 text-sm sm:text-base font-light leading-relaxed mb-8">
              Perched above the city lights, our rooftop terrace offers an unmatched dining ambiance. Whether you are watching the golden Bhandara sunset with a steaming cup of artisan coffee or celebrating an intimate anniversary under a canopy of stars, our rooftop creates lifelong memories.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="border-l-2 border-amber-500 pl-4">
                <div className="font-serif text-2xl font-bold text-amber-400 mb-1">360° View</div>
                <p className="text-xs text-neutral-400">Panoramic views of the Bhandara skyline.</p>
              </div>
              <div className="border-l-2 border-amber-500 pl-4">
                <div className="font-serif text-2xl font-bold text-amber-400 mb-1">Candlelight</div>
                <p className="text-xs text-neutral-400">Curated romantic setups for couples.</p>
              </div>
            </div>

            <button
              onClick={onOpenReservation}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-neutral-950 font-bold uppercase tracking-wider text-xs shadow-lg hover:brightness-110 transition-all flex items-center gap-2.5"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Rooftop Table</span>
            </button>
          </div>

          <div className="relative">
            <div className="absolute -inset-2 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 rounded-3xl blur-2xl" />
            <div className="relative rounded-2xl overflow-hidden border border-amber-500/30 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000&auto=format&fit=crop" 
                alt="Rooftop Dining" 
                className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
