import React, { useState } from 'react';
import { INITIAL_REVIEWS } from '../data/cafeData';
import { Review } from '../types/cafe';
import { Star, Sparkles, MessageSquarePlus, CheckCircle } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [showReviewModal, setShowReviewModal] = useState<boolean>(false);
  const [newName, setNewName] = useState<string>('');
  const [newRating, setNewRating] = useState<number>(5);
  const [newComment, setNewComment] = useState<string>('');
  const [newLocation, setNewLocation] = useState<string>('Bhandara');
  const [dishRecommended, setDishRecommended] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newComment) return;

    const newRev: Review = {
      id: `rev_${Date.now()}`,
      name: newName,
      rating: newRating,
      comment: newComment,
      date: 'Just now',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
      location: newLocation,
      dishRecommended
    };

    setReviews([newRev, ...reviews]);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowReviewModal(false);
      setNewName('');
      setNewComment('');
      setDishRecommended('');
    }, 2000);
  };

  return (
    <section id="reviews" className="py-24 bg-[#fbfbf9] text-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-700 text-xs font-semibold uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Customer Love & Testimonials</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight mb-2">
              What Our Guests <span className="text-amber-600">Say</span>
            </h2>
            <p className="text-neutral-600 text-base font-light">
              Rated 4.9 / 5.0 by hundreds of happy diners in Bhandara.
            </p>
          </div>

          <button
            onClick={() => setShowReviewModal(true)}
            className="px-6 py-3 rounded-full bg-neutral-900 text-white font-semibold text-xs uppercase tracking-wider hover:bg-amber-600 transition-colors flex items-center gap-2 shadow-md"
          >
            <MessageSquarePlus className="w-4 h-4 text-amber-400" />
            <span>Write a Review</span>
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-8 rounded-2xl border border-neutral-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-4 text-amber-500">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>
                <p className="text-neutral-700 text-sm font-light leading-relaxed mb-6 italic">
                  "{rev.comment}"
                </p>
                {rev.dishRecommended && (
                  <div className="inline-block bg-amber-50 text-amber-800 text-[11px] font-semibold px-3 py-1 rounded-md border border-amber-200 mb-6">
                    Recommended: {rev.dishRecommended}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-neutral-100">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-12 h-12 rounded-full object-cover border border-amber-300"
                />
                <div>
                  <h4 className="font-serif font-bold text-base text-neutral-900">{rev.name}</h4>
                  <div className="text-xs text-neutral-400">{rev.location} • <span className="text-amber-600">{rev.date}</span></div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Write Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-2xl border border-neutral-200 relative">
            <h3 className="font-serif text-2xl font-bold mb-2">Share Your Experience</h3>
            <p className="text-xs text-neutral-500 mb-6">We value your feedback at THE CAFE & ROOFTOP.</p>

            {submitted ? (
              <div className="py-12 text-center">
                <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                <h4 className="font-serif font-bold text-lg mb-2">Thank You!</h4>
                <p className="text-xs text-neutral-500">Your review has been published successfully.</p>
              </div>
            ) : (
              <form onSubmit={handleAddReview} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-amber-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1">Rating</label>
                  <select
                    value={newRating}
                    onChange={(e) => setNewRating(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-amber-600 bg-white"
                  >
                    <option value={5}>★★★★★ (5/5 Stars - Excellent)</option>
                    <option value={4}>★★★★☆ (4/5 Stars - Very Good)</option>
                    <option value={3}>★★★☆☆ (3/5 Stars - Good)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1">Favorite Dish Recommended</label>
                  <input
                    type="text"
                    value={dishRecommended}
                    onChange={(e) => setDishRecommended(e.target.value)}
                    placeholder="e.g. Signature Cappuccino, Wood-Fired Pizza"
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-amber-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1">Your Review</label>
                  <textarea
                    required
                    rows={3}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Tell us about the ambiance, food, and coffee..."
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-amber-600"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowReviewModal(false)}
                    className="px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:bg-neutral-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-neutral-900 text-white text-xs font-semibold uppercase tracking-wider hover:bg-amber-600 transition-colors"
                  >
                    Submit Review
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
