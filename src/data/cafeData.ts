import { MenuItem, Review, SpecialOffer, GalleryImage } from '../types/cafe';

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  // Coffee
  {
    id: 'c-1',
    name: 'Signature Rooftop Cappuccino',
    category: 'Coffee',
    price: 180,
    originalPrice: 220,
    description: 'Rich artisanal espresso infused with velvety steamed milk and a delicate dusting of organic cocoa.',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    isPopular: true,
    isChefSpecial: true,
    calories: '140 kcal',
    tags: ['Best Seller', 'Artisan Brew']
  },
  {
    id: 'c-2',
    name: 'Caramel Hazelnut Macchiato',
    category: 'Coffee',
    price: 220,
    description: 'Freshly pulled espresso layered with vanilla-infused milk, toasted hazelnut, and golden caramel drizzle.',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    isPopular: true,
    calories: '210 kcal',
    tags: ['Sweet', 'Hazelnut']
  },
  {
    id: 'c-3',
    name: 'Belgian Dark Mocha Latte',
    category: 'Coffee',
    price: 240,
    description: 'Single-origin espresso blended with melted 70% Belgian chocolate and textured whole milk.',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    calories: '250 kcal',
    tags: ['Chocolate', 'Rich']
  },
  {
    id: 'c-4',
    name: 'Classic Café Latte',
    category: 'Coffee',
    price: 160,
    description: 'Smooth double-shot espresso with silky microfoam milk poured to perfection.',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    calories: '120 kcal'
  },

  // Tea
  {
    id: 't-1',
    name: 'Royal Kashmiri Kahwa Tea',
    category: 'Tea',
    price: 150,
    description: 'Traditional green tea infused with whole cardamom, cinnamon, saffron strands, and crushed almonds.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    isChefSpecial: true,
    calories: '45 kcal',
    tags: ['Saffron', 'Traditional']
  },
  {
    id: 't-2',
    name: 'Blue Pea Botanical Herbal Tea',
    category: 'Tea',
    price: 170,
    description: 'Caffeine-free butterfly pea flowers infused with lemongrass, lavender, and a dash of honey.',
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    isPopular: true,
    calories: '20 kcal',
    tags: ['Botanical', 'Detox']
  },

  // Cold Coffee
  {
    id: 'cc-1',
    name: 'Signature Cold Frappé with Ice Cream',
    category: 'Cold Coffee',
    price: 260,
    originalPrice: 300,
    description: 'Blended chilled espresso with rich vanilla bean ice cream, chocolate flakes, and whipped cream.',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    isPopular: true,
    isChefSpecial: true,
    calories: '340 kcal'
  },
  {
    id: 'cc-2',
    name: 'Vietnamese Iced Condensed Milk Coffee',
    category: 'Cold Coffee',
    price: 230,
    description: 'Strong drip dark roast coffee poured over sweet condensed milk and cracked ice.',
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    calories: '220 kcal',
    tags: ['Strong', 'Refreshing']
  },

  // Mocktails
  {
    id: 'm-1',
    name: 'Sunset Rooftop Passion Cooler',
    category: 'Mocktails',
    price: 220,
    description: 'Exotic passion fruit purée, fresh lime juice, mint sprigs, and sparkling ginger ale.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    isPopular: true,
    isChefSpecial: true,
    calories: '130 kcal',
    tags: ['Refreshing', 'Signature']
  },
  {
    id: 'm-2',
    name: 'Blue Lagoon Citrus Sparkle',
    category: 'Mocktails',
    price: 200,
    description: 'Curacao syrup, sweet and sour mix, topped with sprite and crushed mint leaves.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    calories: '150 kcal'
  },

  // Pizza
  {
    id: 'p-1',
    name: 'Wood-Fired Margherita Royale',
    category: 'Pizza',
    price: 380,
    originalPrice: 450,
    description: 'San Marzano tomato sauce, fresh imported mozzarella, basil leaves, and extra virgin olive oil.',
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    isPopular: true,
    isChefSpecial: true,
    calories: '580 kcal',
    tags: ['Wood-Fired', 'Classic']
  },
  {
    id: 'p-2',
    name: 'Exotic Peri Peri Chicken Pizza',
    category: 'Pizza',
    price: 460,
    description: 'Spicy peri peri grilled chicken, bell peppers, jalapeños, red onions, and gooey mozzarella cheese.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop',
    isVeg: false,
    isPopular: true,
    calories: '690 kcal',
    tags: ['Non-Veg', 'Spicy']
  },

  // Burger
  {
    id: 'b-1',
    name: 'Truffle Mushroom Swiss Burger',
    category: 'Burger',
    price: 340,
    description: 'Juicy vegetable & mushroom patty infused with truffle oil, melted Swiss cheese, and garlic aioli in a brioche bun.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    isPopular: true,
    calories: '520 kcal',
    tags: ['Truffle', 'Gourmet']
  },
  {
    id: 'b-2',
    name: 'Crispy Southern Fried Chicken Burger',
    category: 'Burger',
    price: 390,
    description: 'Crispy golden fried chicken breast, spicy sriracha mayo, iceberg lettuce, and pickles in a toasted brioche bun.',
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?q=80&w=800&auto=format&fit=crop',
    isVeg: false,
    isChefSpecial: true,
    calories: '680 kcal',
    tags: ['Non-Veg', 'Crispy']
  },

  // Pasta
  {
    id: 'pas-1',
    name: 'Penne in White Truffle Alfredo',
    category: 'Pasta',
    price: 420,
    description: 'Penne pasta tossed in a rich parmesan cream sauce with wild forest mushrooms, garlic, and truffle oil.',
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6284ba9?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    isPopular: true,
    isChefSpecial: true,
    calories: '610 kcal',
    tags: ['Creamy', 'Chef Pick']
  },
  {
    id: 'pas-2',
    name: 'Spaghetti Arrabbiata with Chicken',
    category: 'Pasta',
    price: 450,
    description: 'Spaghetti in spicy roasted garlic tomato sauce, grilled chicken strips, fresh basil, and parmesan shavings.',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=800&auto=format&fit=crop',
    isVeg: false,
    calories: '590 kcal',
    tags: ['Non-Veg', 'Spicy']
  },

  // Sandwich
  {
    id: 's-1',
    name: 'Grilled Pesto Veggie Panini',
    category: 'Sandwich',
    price: 280,
    description: 'Artisan panini bread layered with basil pesto, grilled zucchini, bell peppers, sun-dried tomatoes, and mozzarella.',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    calories: '410 kcal'
  },

  // Chinese
  {
    id: 'ch-1',
    name: 'Wok-Tossed Chilli Garlic Noodles',
    category: 'Chinese',
    price: 290,
    description: 'Hakka noodles tossed in fiery burnt garlic sauce, crunchy Asian greens, and spring onions.',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    isPopular: true,
    calories: '480 kcal'
  },
  {
    id: 'ch-2',
    name: 'Crispy Honey Chilli Potatoes',
    category: 'Chinese',
    price: 260,
    description: 'Golden fried potato fingers glazed in spicy sweet chilli sauce with toasted sesame seeds.',
    image: 'https://images.unsplash.com/photo-1526318896980-cf78c08b2474?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    calories: '390 kcal'
  },

  // Continental
  {
    id: 'con-1',
    name: 'Grilled Cottage Cheese Steak with Herb Jus',
    category: 'Continental',
    price: 480,
    description: 'Marinated paneer steak served with roasted seasonal vegetables, potato mash, and mushroom herb sauce.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    isChefSpecial: true,
    calories: '520 kcal',
    tags: ['Continental', 'Healthy']
  },

  // Desserts
  {
    id: 'd-1',
    name: 'Classic New York Baked Cheesecake',
    category: 'Desserts',
    price: 320,
    originalPrice: 380,
    description: 'Rich, creamy baked vanilla cheesecake on a buttery graham cracker crust with berry compote.',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    isPopular: true,
    isChefSpecial: true,
    calories: '410 kcal',
    tags: ['Must Try', 'Dessert']
  },

  // Cakes
  {
    id: 'ck-1',
    name: 'Belgian Truffle Chocolate Cake Slice',
    category: 'Cakes',
    price: 290,
    description: 'Decadent 3-layer dark chocolate sponge soaked in chocolate ganache.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    isPopular: true,
    calories: '480 kcal'
  },

  // Brownies
  {
    id: 'br-1',
    name: 'Sizzling Hot Fudge Brownie with Vanilla Ice Cream',
    category: 'Brownies',
    price: 280,
    description: 'Fudgy walnut chocolate brownie served hot on a sizzling iron plate with a scoop of premium vanilla ice cream.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    isPopular: true,
    isChefSpecial: true,
    calories: '520 kcal',
    tags: ['Sizzling', 'Best Seller']
  },

  // Ice Cream
  {
    id: 'ic-1',
    name: 'Artisanal Roasted Almond & Honey Gelato',
    category: 'Ice Cream',
    price: 220,
    description: 'Handcrafted Italian gelato infused with roasted crunchy almonds and wild forest honey.',
    image: 'https://images.unsplash.com/photo-1560008511-11c63416e52d?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    calories: '260 kcal'
  },

  // Milkshakes
  {
    id: 'ms-1',
    name: 'Ferrero Rocher Crunch Milkshake',
    category: 'Milkshakes',
    price: 290,
    description: 'Thick blended milkshake with Ferrero Rocher chocolates, Nutella swirl, whipped cream, and chopped hazelnuts.',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
    isPopular: true,
    calories: '540 kcal',
    tags: ['Nutella', 'Rich']
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Dr. Rajesh Deshmukh',
    rating: 5,
    comment: 'Absolute crown jewel of Bhandara! The rooftop ambiance during sunset is magical, and their Signature Cappuccino and Wood-Fired Pizza are world-class.',
    date: '2 days ago',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    location: 'Bhandara City',
    dishRecommended: 'Wood-Fired Margherita Royale'
  },
  {
    id: 'rev-2',
    name: 'Pooja & Aniket Sharma',
    rating: 5,
    comment: 'We celebrated our anniversary at the Rooftop Canopy. The candlelight setup and continental food exceeded all expectations right here in Bhandara!',
    date: '1 week ago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    location: 'Nagpur / Bhandara',
    dishRecommended: 'Penne in White Truffle Alfredo'
  },
  {
    id: 'rev-3',
    name: 'Saurabh Kale',
    rating: 5,
    comment: 'Fast online ordering and piping hot food delivery! The Ferrero Rocher Milkshake and Peri Peri Pizza are out of this world.',
    date: '2 weeks ago',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    location: 'Bhandara',
    dishRecommended: 'Ferrero Rocher Milkshake'
  }
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'off-1',
    title: 'Rooftop Sunset Happy Hours',
    subtitle: 'Flat 20% OFF on All Beverages & Starters',
    description: 'Join us between 4:00 PM and 7:00 PM daily on the rooftop for breathtaking sunset views and special beverage discounts.',
    code: 'HAPPY20',
    discount: '20% OFF',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop',
    validTill: 'Valid Daily (4 PM - 7 PM)'
  },
  {
    id: 'off-2',
    title: 'Weekend Couple Candlelight Deal',
    subtitle: 'Complimentary Dessert with Every Table Reservation',
    description: 'Book your romantic rooftop table this weekend and enjoy a complimentary New York Cheesecake or Sizzling Brownie.',
    code: 'ROOFTOP15',
    discount: 'Free Dessert',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop',
    validTill: 'Valid Sat & Sun'
  },
  {
    id: 'off-3',
    title: 'First Online Order Special',
    subtitle: 'Save ₹100 on Your First Online Delivery',
    description: 'Ordering online for home delivery in Bhandara? Use code WELCOME100 to instantly save ₹100 on orders above ₹499.',
    code: 'WELCOME100',
    discount: '₹100 OFF',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop',
    validTill: 'Valid for New Users'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'gal-user-1',
    title: 'Cafe Interior & Wood-Fired Pizza',
    category: 'Cuisine',
    image: '/src/assets/images/cafe_interior_pizza_dining_1785858863888.jpg',
    caption: 'Our signature blue interior setting with fresh wood-fired pizza and toasted sandwiches.'
  },
  {
    id: 'gal-user-2',
    title: 'Signature Chocolate Thick Shake',
    category: 'Coffee',
    image: '/src/assets/images/chocolate_thick_shake_1785858877973.jpg',
    caption: 'Decadent chocolate shake with wafer stick and chocolate drizzle at THE CAFE.'
  },
  {
    id: 'gal-1',
    title: 'Magical Rooftop Twilight Ambiance',
    category: 'Rooftop',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop',
    caption: 'Bhandara’s finest open-air rooftop dining under the stars.'
  },
  {
    id: 'gal-2',
    title: 'Artisanal Latte Art',
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1000&auto=format&fit=crop',
    caption: 'Expertly crafted by our master barista.'
  },
  {
    id: 'gal-3',
    title: 'Wood-Fired Pizza Station',
    category: 'Cuisine',
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?q=80&w=1000&auto=format&fit=crop',
    caption: 'Authentic Italian crusts baked to perfection.'
  },
  {
    id: 'gal-4',
    title: 'Luxury Indoor Dining Lounge',
    category: 'Ambiance',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop',
    caption: 'Pristine white luxury interiors with gold accents.'
  },
  {
    id: 'gal-5',
    title: 'Birthday & Anniversary Celebrations',
    category: 'Events',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1000&auto=format&fit=crop',
    caption: 'Creating unforgettable memories with loved ones.'
  },
  {
    id: 'gal-6',
    title: 'Gourmet Continental Platter',
    category: 'Cuisine',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1000&auto=format&fit=crop',
    caption: 'Fresh ingredients and chef-crafted flavors.'
  }
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600&auto=format&fit=crop',
    likes: '1.4k',
    comments: '84',
    caption: 'Evening lights are on at THE CAFE & ROOFTOP Bhandara! Come experience luxury dining above the city. ✨'
  },
  {
    id: 'ig-2',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=600&auto=format&fit=crop',
    likes: '952',
    comments: '42',
    caption: 'Nothing beats our signature cappuccino on a pleasant evening. ☕'
  },
  {
    id: 'ig-3',
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?q=80&w=600&auto=format&fit=crop',
    likes: '2.1k',
    comments: '128',
    caption: 'Fresh out of the wood-fired oven! Margherita Royale made with imported mozzarella. 🍕'
  },
  {
    id: 'ig-4',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=600&auto=format&fit=crop',
    likes: '1.8k',
    comments: '96',
    caption: 'Birthday celebrations done right! Reserve your private celebration canopy today. 🎉'
  }
];

export const FAQ_ITEMS = [
  {
    q: 'Where is THE CAFE & ROOFTOP located?',
    a: 'We are located at Main Station Road, Near Civil Lines, Bhandara, Maharashtra 441904. We feature both luxurious air-conditioned indoor seating and Bhandara’s premier open-air rooftop dining.'
  },
  {
    q: 'Do you offer home delivery in Bhandara?',
    a: 'Yes! You can order online directly through our website with fast home delivery across Bhandara city or choose convenient takeaway.'
  },
  {
    q: 'How can I reserve a table for a special occasion?',
    a: 'You can use our instant Table Reservation system on the website to choose your date, time, number of guests, and seating area (Indoor Luxury or Rooftop Canopy). You will receive instant confirmation.'
  },
  {
    q: 'Are there vegetarian and vegan options available?',
    a: 'Yes, we have an extensive menu with clearly marked Veg and Non-Veg options, including wood-fired pizzas, gourmet pastas, continental steaks, and artisan coffee.'
  }
];
