import React from 'react';
import { MenuItem } from '../types/cafe';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistItems: MenuItem[];
  onRemoveFromWishlist: (id: string) => void;
  onAddToCart: (item: MenuItem) => void;
}

export const WishlistModal: React.FC<WishlistModalProps> = ({
  isOpen,
  onClose,
  wishlistItems,
  onRemoveFromWishlist,
  onAddToCart
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden relative flex flex-col h-[600px]">
        
        {/* Header */}
        <div className="p-6 border-b border-neutral-200 flex items-center justify-between bg-[#fbfbf9]">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            <h3 className="font-serif font-bold text-xl text-neutral-900">Your Favorite Items</h3>
            <span className="bg-rose-100 text-rose-800 text-xs font-bold px-2 py-0.5 rounded-full">
              {wishlistItems.length}
            </span>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-neutral-200 transition-colors">
            <X className="w-5 h-5 text-neutral-700" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-grow overflow-y-auto p-6 space-y-4">
          {wishlistItems.length === 0 ? (
            <div className="text-center py-24">
              <Heart className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
              <h4 className="font-serif font-bold text-lg text-neutral-800 mb-1">Your wishlist is empty</h4>
              <p className="text-xs text-neutral-500">Click the heart icon on any menu item to save it here.</p>
            </div>
          ) : (
            wishlistItems.map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-4 rounded-xl bg-[#fbfbf9] border border-neutral-200">
                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                <div className="flex-grow">
                  <h4 className="font-serif font-bold text-sm text-neutral-900">{item.name}</h4>
                  <div className="text-xs font-bold text-amber-600">₹{item.price}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      onAddToCart(item);
                      onRemoveFromWishlist(item.id);
                    }}
                    className="px-4 py-2 rounded-full bg-neutral-900 text-white font-semibold text-xs uppercase tracking-wider hover:bg-amber-600 transition-colors flex items-center gap-1.5"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Move to Cart</span>
                  </button>
                  <button
                    onClick={() => onRemoveFromWishlist(item.id)}
                    className="p-2 text-neutral-400 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
