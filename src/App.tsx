import React, { useState } from 'react';
import { INITIAL_MENU_ITEMS } from './data/cafeData';
import { MenuItem, CartItem, Order, TableReservation } from './types/cafe';

import { CafeNavbar } from './components/CafeNavbar';
import { Hero } from './components/Hero';
import { AboutCafe } from './components/AboutCafe';
import { MenuSection } from './components/MenuSection';
import { RooftopExperience } from './components/RooftopExperience';
import { SpecialOffers } from './components/SpecialOffers';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { InstagramFeed } from './components/InstagramFeed';
import { ContactCafe } from './components/ContactCafe';
import { FooterCafe } from './components/FooterCafe';

import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { TableReservationModal } from './components/TableReservationModal';
import { AdminDashboard } from './components/AdminDashboard';
import { AiConciergeModal } from './components/AiConciergeModal';
import { QrCodeModal } from './components/QrCodeModal';
import { WishlistModal } from './components/WishlistModal';

import { MessageCircle } from 'lucide-react';

export default function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [reservations, setReservations] = useState<TableReservation[]>([]);
  
  const [appliedCoupon, setAppliedCoupon] = useState<string>('');
  const [discountAmount, setDiscountAmount] = useState<number>(0);

  // Modals state
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [qrMenuOpen, setQrMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Cart operations
  const handleAddToCart = (item: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((ci) => ci.item.id === item.id);
      if (existing) {
        return prev.map((ci) => 
          ci.item.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCartItems((prev) => {
      return prev.map((ci) => {
        if (ci.item.id === itemId) {
          const newQty = ci.quantity + delta;
          return newQty > 0 ? { ...ci, quantity: newQty } : null;
        }
        return ci;
      }).filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((ci) => ci.item.id !== itemId));
  };

  // Wishlist operations
  const handleAddToWishlist = (item: MenuItem) => {
    setWishlistIds((prev) => {
      if (prev.includes(item.id)) {
        return prev.filter((id) => id !== item.id);
      }
      return [...prev, item.id];
    });
  };

  // Coupon handling
  const handleApplyCoupon = (code: string) => {
    setAppliedCoupon(code);
    if (code === 'HAPPY20') setDiscountAmount(100);
    else if (code === 'ROOFTOP15') setDiscountAmount(150);
    else if (code === 'WELCOME100') setDiscountAmount(100);
    else setDiscountAmount(50);
  };

  // Order & Reservation Success
  const handleOrderSuccess = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
    setCartItems([]);
    setAppliedCoupon('');
    setDiscountAmount(0);
  };

  const handleReservationSuccess = (res: TableReservation) => {
    setReservations((prev) => [res, ...prev]);
  };

  // Menu management
  const handleAddMenuItem = (item: MenuItem) => {
    setMenuItems((prev) => [item, ...prev]);
  };

  const handleDeleteMenuItem = (id: string) => {
    setMenuItems((prev) => prev.filter((m) => m.id !== id));
  };

  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status } : o));
  };

  const cartCount = cartItems.reduce((acc, ci) => acc + ci.quantity, 0);
  const wishlistItems = menuItems.filter((m) => wishlistIds.includes(m.id));

  return (
    <div className={`min-h-screen font-sans selection:bg-amber-500/30 selection:text-amber-900 ${isDarkMode ? 'bg-neutral-950 text-neutral-100' : 'bg-white text-neutral-900'}`}>
      
      {/* Navbar */}
      <CafeNavbar
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenReservation={() => setReservationOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenAiChat={() => setAiChatOpen(true)}
        onOpenLoyalty={() => setAiChatOpen(true)}
        onOpenQrMenu={() => setQrMenuOpen(true)}
        isDarkMode={isDarkMode}
        toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />

      {/* Hero Section */}
      <Hero
        onOpenReservation={() => setReservationOpen(true)}
        onScrollToMenu={() => {
          const el = document.getElementById('menu');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* About Section */}
      <AboutCafe />

      {/* Digital Menu */}
      <MenuSection
        menuItems={menuItems}
        onAddToCart={handleAddToCart}
        onAddToWishlist={handleAddToWishlist}
        wishlistIds={wishlistIds}
      />

      {/* Rooftop Experience */}
      <RooftopExperience
        onOpenReservation={() => setReservationOpen(true)}
      />

      {/* Special Offers */}
      <SpecialOffers
        onApplyCoupon={handleApplyCoupon}
      />

      {/* Gallery Section */}
      <GallerySection />

      {/* Reviews Section */}
      <ReviewsSection />

      {/* Instagram Feed */}
      <InstagramFeed />

      {/* Contact Section */}
      <ContactCafe />

      {/* Footer */}
      <FooterCafe />

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919876543210?text=Hello%20The%20Cafe%20%26%20Rooftop%20Bhandara%2C%20I%20would%20like%20to%20inquire%20about..."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 fill-white" />
      </a>

      {/* Modals & Drawers */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        appliedCoupon={appliedCoupon}
        discountAmount={discountAmount}
        onProceedToCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartItems={cartItems}
        discountAmount={discountAmount}
        onOrderSuccess={handleOrderSuccess}
      />

      <TableReservationModal
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
        onReservationSuccess={handleReservationSuccess}
      />

      <AdminDashboard
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        menuItems={menuItems}
        onAddMenuItem={handleAddMenuItem}
        onDeleteMenuItem={handleDeleteMenuItem}
        orders={orders}
        reservations={reservations}
        onUpdateOrderStatus={handleUpdateOrderStatus}
      />

      <AiConciergeModal
        isOpen={aiChatOpen}
        onClose={() => setAiChatOpen(false)}
        onOpenReservation={() => {
          setAiChatOpen(false);
          setReservationOpen(true);
        }}
      />

      <QrCodeModal
        isOpen={qrMenuOpen}
        onClose={() => setQrMenuOpen(false)}
      />

      <WishlistModal
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistItems={wishlistItems}
        onRemoveFromWishlist={handleAddToWishlist}
        onAddToCart={handleAddToCart}
      />

    </div>
  );
}
