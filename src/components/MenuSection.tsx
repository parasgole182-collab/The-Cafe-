import React, { useState } from 'react';
import { MenuItem } from '../types/cafe';
import { Search, Sparkles, Heart, ShoppingBag, Check, Plus, Filter } from 'lucide-react';

interface MenuSectionProps {
  menuItems: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
  onAddToWishlist: (item: MenuItem) => void;
  wishlistIds: string[];
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  menuItems,
  onAddToCart,
  onAddToWishlist,
  wishlistIds
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [vegOnly, setVegOnly] = useState<boolean>(false);
  const [addedItemIds, setAddedItemIds] = useState<{ [key: string]: boolean }>({});

  const categories = [
    'All',
    'Coffee',
    'Tea',
    'Cold Coffee',
    'Mocktails',
    'Pizza',
    'Burger',
    'Pasta',
    'Sandwich',
    'Chinese',
    'Continental',
    'Desserts',
    'Cakes',
    'Brownies',
    'Ice Cream',
    'Milkshakes'
  ];

  const handleAddToCartWithFeedback = (item: MenuItem) => {
    onAddToCart(item);
    setAddedItemIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesVeg = vegOnly ? item.isVeg : true;
    return matchesCategory && matchesSearch && matchesVeg;
  });

  return (
    <section id="menu" className="py-24 bg-white text-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-700 text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Digital Menu & Culinary Art</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight mb-6">
            Explore Our <span className="text-amber-600">Gourmet Menu</span>
          </h2>
          <p className="text-neutral-600 text-base sm:text-lg font-light leading-relaxed">
            From handcrafted artisan coffee to wood-fired pizzas and decadent desserts, every item is prepared fresh with the finest ingredients.
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-[#fbfbf9] p-4 rounded-2xl border border-neutral-200">
          
          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              placeholder="Search coffee, pizza, desserts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-neutral-200 text-sm focus:outline-none focus:border-amber-500 transition-colors"
            />
          </div>

          {/* Veg Filter Toggle */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <button
              onClick={() => setVegOnly(!vegOnly)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border transition-colors ${
                vegOnly 
                  ? 'bg-emerald-600 text-white border-emerald-600' 
                  : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${vegOnly ? 'bg-white' : 'bg-emerald-500'}`} />
              <span>Pure Veg Only</span>
            </button>
            <span className="text-xs text-neutral-500">
              Showing {filteredItems.length} items
            </span>
          </div>

        </div>

        {/* Category Horizontal Scroller */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-neutral-900 text-white shadow-md'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 bg-[#fbfbf9] rounded-2xl border border-neutral-200">
            <p className="text-neutral-500 text-base mb-2">No menu items found matching your search.</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); setVegOnly(false); }}
              className="text-xs font-semibold text-amber-600 hover:underline uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => {
              const isWishlisted = wishlistIds.includes(item.id);
              const isAdded = addedItemIds[item.id];

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-neutral-200 shadow-sm hover:shadow-xl hover:border-amber-400/40 transition-all duration-300 overflow-hidden flex flex-col group"
                >
                  {/* Image Container */}
                  <div className="relative h-52 overflow-hidden bg-neutral-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Veg / Non-Veg Badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-bold shadow-xs">
                      <span className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-emerald-600' : 'bg-rose-600'}`} />
                      <span className={item.isVeg ? 'text-emerald-700' : 'text-rose-700'}>
                        {item.isVeg ? 'VEG' : 'NON-VEG'}
                      </span>
                    </div>

                    {/* Popular / Chef Special Badge */}
                    <div className="absolute top-3 right-3 flex flex-col gap-1 items-end">
                      {item.isChefSpecial && (
                        <span className="bg-amber-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider shadow-sm">
                          Chef Special
                        </span>
                      )}
                      {item.isPopular && !item.isChefSpecial && (
                        <span className="bg-yellow-500 text-neutral-950 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider shadow-sm">
                          Best Seller
                        </span>
                      )}
                    </div>

                    {/* Wishlist Button */}
                    <button
                      onClick={() => onAddToWishlist(item)}
                      className="absolute bottom-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-md shadow-md hover:bg-white transition-colors"
                      title="Save to Wishlist"
                    >
                      <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-neutral-600'}`} />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-serif font-bold text-lg text-neutral-900 group-hover:text-amber-600 transition-colors">
                        {item.name}
                      </h3>
                      <div className="text-right">
                        <div className="font-serif font-bold text-lg text-neutral-900">
                          ₹{item.price}
                        </div>
                        {item.originalPrice && (
                          <div className="text-xs text-neutral-400 line-through">
                            ₹{item.originalPrice}
                          </div>
                        )}
                      </div>
                    </div>

                    <p className="text-neutral-600 text-xs sm:text-sm font-light leading-relaxed mb-4 flex-grow">
                      {item.description}
                    </p>

                    {/* Tags & Calories */}
                    <div className="flex items-center justify-between pt-4 border-t border-neutral-100 mt-auto">
                      <span className="text-[11px] text-neutral-400 font-medium">
                        {item.calories || 'Freshly Prepared'}
                      </span>

                      {/* Add to Cart Button */}
                      <button
                        onClick={() => handleAddToCartWithFeedback(item)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                          isAdded 
                            ? 'bg-emerald-600 text-white' 
                            : 'bg-neutral-900 text-white hover:bg-amber-600'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
