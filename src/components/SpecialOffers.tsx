import React from 'react';
import { SPECIAL_OFFERS } from '../data/cafeData';
import { Sparkles, Tag, ArrowRight } from 'lucide-react';

interface SpecialOffersProps {
  onApplyCoupon: (code: string) => void;
}

export const SpecialOffers: React.FC<SpecialOffersProps> = ({ onApplyCoupon }) => {
  return (
    <section id="offers" className="py-24 bg-[#fbfbf9] text-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-700 text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Exclusive Savings & Deals</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight mb-6">
            Special Offers & <span className="text-amber-600">Combos</span>
          </h2>
          <p className="text-neutral-600 text-base sm:text-lg font-light leading-relaxed">
            Take advantage of our daily happy hours, weekend candlelight specials, and first-order discounts.
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SPECIAL_OFFERS.map((offer) => (
            <div
              key={offer.id}
              className="bg-white rounded-2xl border border-neutral-200 shadow-sm hover:shadow-xl hover:border-amber-400/50 transition-all duration-300 overflow-hidden flex flex-col group"
            >
              <div className="relative h-48 overflow-hidden bg-neutral-100">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-amber-600 text-white font-bold text-xs px-3 py-1 rounded-full shadow-md uppercase tracking-wider">
                  {offer.discount}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="text-xs text-amber-600 font-semibold uppercase tracking-wider mb-1">
                  {offer.validTill}
                </div>
                <h3 className="font-serif font-bold text-xl text-neutral-900 mb-2">
                  {offer.title}
                </h3>
                <p className="text-sm font-medium text-neutral-800 mb-3">
                  {offer.subtitle}
                </p>
                <p className="text-xs text-neutral-600 font-light leading-relaxed mb-6 flex-grow">
                  {offer.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-neutral-100 mt-auto">
                  <div className="flex items-center gap-1.5 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200 text-amber-800 font-mono text-xs font-bold">
                    <Tag className="w-3.5 h-3.5 text-amber-600" />
                    <span>{offer.code}</span>
                  </div>

                  <button
                    onClick={() => {
                      onApplyCoupon(offer.code);
                      alert(`Coupon code "${offer.code}" applied successfully!`);
                    }}
                    className="text-xs font-bold uppercase tracking-wider text-amber-600 hover:text-amber-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                  >
                    <span>Apply Code</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
