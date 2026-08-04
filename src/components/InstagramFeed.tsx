import React from 'react';
import { INSTAGRAM_POSTS } from '../data/cafeData';
import { Instagram, Heart, MessageCircle, Sparkles } from 'lucide-react';

export const InstagramFeed: React.FC = () => {
  return (
    <section className="py-24 bg-white text-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-700 text-xs font-semibold uppercase tracking-widest mb-4">
            <Instagram className="w-3.5 h-3.5 text-amber-600" />
            <span>@TheCafeAndRooftopBhandara</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight mb-6">
            Follow Us On <span className="text-amber-600">Instagram</span>
          </h2>
          <p className="text-neutral-600 text-base sm:text-lg font-light leading-relaxed">
            Catch daily updates, behind-the-scenes coffee brewing, rooftop twilight moments, and special event announcements.
          </p>
        </div>

        {/* IG Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl bg-neutral-100 h-80 border border-neutral-200 block"
            >
              <img
                src={post.image}
                alt="Instagram post"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 text-white">
                <div className="flex items-center justify-between">
                  <Instagram className="w-5 h-5 text-amber-400" />
                  <div className="flex items-center gap-3 text-xs font-semibold">
                    <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" /> {post.likes}</span>
                    <span className="flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5" /> {post.comments}</span>
                  </div>
                </div>
                <p className="text-xs text-neutral-200 font-light line-clamp-3">
                  {post.caption}
                </p>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
