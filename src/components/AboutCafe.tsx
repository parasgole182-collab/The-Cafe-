import React from 'react';
import { 
  Coffee, Utensils, Sun, Users, Heart, Cake, Leaf, Award, Sparkles 
} from 'lucide-react';

export const AboutCafe: React.FC = () => {
  const highlights = [
    { title: 'Premium Coffee', desc: 'Handcrafted artisan brews from single-origin beans roasted to perfection.', icon: Coffee },
    { title: 'Continental Food', desc: 'Wood-fired pizzas, gourmet pastas, and continental delicacies.', icon: Utensils },
    { title: 'Rooftop Seating', desc: 'Bhandara’s finest open-air rooftop with breathtaking skyline views.', icon: Sun },
    { title: 'Family Dining', desc: 'Spacious and elegant indoor dining tailored for comfortable family gatherings.', icon: Users },
    { title: 'Romantic Ambience', desc: 'Candlelight setups and cozy nooks designed for unforgettable dates.', icon: Heart },
    { title: 'Birthday Celebrations', desc: 'Custom party decoration, anniversary setups, and celebration cakes.', icon: Cake },
    { title: 'Fresh Ingredients', desc: 'Locally sourced farm-fresh produce and premium imported cheeses.', icon: Leaf },
    { title: 'Professional Service', desc: 'Warm hospitality and attentive staff dedicated to your culinary delight.', icon: Award },
  ];

  return (
    <section id="about" className="py-24 bg-[#fbfbf9] text-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-700 text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Welcome to THE CAFE & ROOFTOP</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight mb-6">
            Where Culinary Excellence Meets <span className="text-amber-600">Rooftop Elegance</span>
          </h2>
          <p className="text-neutral-600 text-base sm:text-lg font-light leading-relaxed">
            Nestled in the heart of Bhandara, Maharashtra, THE CAFE & ROOFTOP was born out of a passion for luxury dining, exquisite coffee, and breathtaking open-air spaces. Whether you are sipping an artisan cappuccino under the morning sun or enjoying a candlelight dinner under the stars, every moment here is crafted to perfection.
          </p>
        </div>

        {/* Visual Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-amber-500/20 to-yellow-300/20 rounded-3xl blur-xl" />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-neutral-200">
              <img 
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop" 
                alt="Cafe Interior" 
                className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden sm:block bg-white p-6 rounded-2xl shadow-xl border border-neutral-100 max-w-xs">
              <div className="font-serif text-2xl font-bold text-amber-600 mb-1">4.9 Star Rating</div>
              <p className="text-xs text-neutral-500">Recognized as Bhandara’s most loved luxury dining destination.</p>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
              Designed for Moments That Matter
            </h3>
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-6 font-light">
              Our pristine white luxury aesthetic, accented with warm gold fittings and lush greenery, creates an atmosphere reminiscent of high-end cafés in Dubai or London. From relaxed afternoon coffee catchups to grand birthday celebrations, our spaces adapt to your every mood.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white border border-neutral-200 shadow-xs">
                <div className="font-serif text-xl font-bold text-amber-600 mb-1">100+</div>
                <div className="text-xs text-neutral-500 uppercase tracking-wider">Gourmet Items</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-neutral-200 shadow-xs">
                <div className="font-serif text-xl font-bold text-amber-600 mb-1">360°</div>
                <div className="text-xs text-neutral-500 uppercase tracking-wider">Open Rooftop</div>
              </div>
            </div>
          </div>
        </div>

        {/* 8 Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div 
                key={idx}
                className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm hover:shadow-xl hover:border-amber-400/50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-4 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h4 className="font-serif font-bold text-lg mb-2 text-neutral-900 group-hover:text-amber-600 transition-colors">
                  {item.title}
                </h4>
                <p className="text-neutral-600 text-xs sm:text-sm font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
