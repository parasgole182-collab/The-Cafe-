import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../data/cafeData';
import { GalleryImage } from '../types/cafe';
import { Sparkles, ZoomIn, X } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<string>('All');
  const [activeImage, setActiveImage] = useState<GalleryImage | null>(null);

  const tabs = ['All', 'Rooftop', 'Ambiance', 'Coffee', 'Cuisine', 'Events'];

  const filteredImages = GALLERY_IMAGES.filter(
    (img) => selectedTab === 'All' || img.category === selectedTab
  );

  return (
    <section id="gallery" className="py-24 bg-white text-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-700 text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Visual Journey</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight mb-6">
            Our Luxury <span className="text-amber-600">Gallery</span>
          </h2>
          <p className="text-neutral-600 text-base sm:text-lg font-light leading-relaxed">
            Immerse yourself in the pristine white luxury aesthetic, breathtaking rooftop views, and culinary artistry of THE CAFE & ROOFTOP.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                selectedTab === tab
                  ? 'bg-neutral-900 text-white shadow-md'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveImage(item)}
              className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl cursor-pointer bg-neutral-100 h-72 border border-neutral-200"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest">
                    {item.category}
                  </span>
                  <ZoomIn className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-serif font-bold text-lg mb-1">{item.title}</h3>
                <p className="text-xs text-neutral-300 font-light">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="fixed inset-0 z-50 bg-neutral-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={() => setActiveImage(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-4xl w-full bg-neutral-900 rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl flex flex-col md:flex-row">
            <div className="md:w-2/3 h-[350px] md:h-[500px]">
              <img src={activeImage.image} alt={activeImage.title} className="w-full h-full object-cover" />
            </div>
            <div className="md:w-1/3 p-8 flex flex-col justify-center text-white">
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest mb-2">
                {activeImage.category}
              </span>
              <h3 className="font-serif text-2xl font-bold mb-4">{activeImage.title}</h3>
              <p className="text-neutral-300 text-sm font-light leading-relaxed mb-6">
                {activeImage.caption}
              </p>
              <div className="text-xs text-neutral-400">
                THE CAFE & ROOFTOP • Bhandara
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
