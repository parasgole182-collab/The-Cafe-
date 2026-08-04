import React, { useState, useEffect } from 'react';
import { 
  Coffee, ShoppingBag, Heart, Calendar, Menu as MenuIcon, X, 
  ShieldCheck, Phone, Sparkles, MessageCircle, Moon, Sun, Search
} from 'lucide-react';

interface CafeNavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenReservation: () => void;
  onOpenAdmin: () => void;
  onOpenAiChat: () => void;
  onOpenLoyalty: () => void;
  onOpenQrMenu: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export const CafeNavbar: React.FC<CafeNavbarProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenReservation,
  onOpenAdmin,
  onOpenAiChat,
  onOpenLoyalty,
  onOpenQrMenu,
  isDarkMode,
  toggleDarkMode
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Rooftop', href: '#rooftop' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Offers', href: '#offers' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? isDarkMode 
          ? 'bg-neutral-900/95 backdrop-blur-md shadow-lg border-b border-neutral-800 py-3' 
          : 'bg-white/95 backdrop-blur-md shadow-md border-b border-neutral-100 py-3'
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-600 group-hover:scale-105 transition-transform">
            <Coffee className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <div className={`font-serif font-bold text-lg tracking-wide uppercase ${isDarkMode ? 'text-white' : 'text-neutral-900'}`}>
              THE CAFE <span className="text-amber-600">&</span> ROOFTOP
            </div>
            <div className="text-[10px] tracking-widest text-amber-600/90 font-medium uppercase">
              Bhandara, Maharashtra
            </div>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-amber-600 ${
                isScrolled 
                  ? isDarkMode ? 'text-neutral-300' : 'text-neutral-700' 
                  : 'text-neutral-800 drop-shadow-xs font-semibold'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          
          {/* QR Menu */}
          <button
            onClick={onOpenQrMenu}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full bg-amber-500/10 text-amber-700 border border-amber-300/40 hover:bg-amber-500/20 transition-colors"
            title="QR Code Menu"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>QR Menu</span>
          </button>

          {/* AI Concierge */}
          <button
            onClick={onOpenAiChat}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 text-white shadow-xs hover:brightness-105 transition-all"
            title="Cafe AI Assistant"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">AI Concierge</span>
          </button>

          {/* Wishlist Button */}
          <button
            onClick={onOpenWishlist}
            className={`relative p-2 rounded-full border transition-colors ${
              isDarkMode ? 'border-neutral-700 text-neutral-300 hover:bg-neutral-800' : 'border-neutral-200 text-neutral-700 hover:bg-neutral-50'
            }`}
            title="Wishlist"
          >
            <Heart className="w-4 h-4 text-rose-500" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className={`relative p-2 rounded-full border transition-colors ${
              isDarkMode ? 'border-neutral-700 text-neutral-300 hover:bg-neutral-800' : 'border-neutral-200 text-neutral-700 hover:bg-neutral-50'
            }`}
            title="Shopping Cart"
          >
            <ShoppingBag className="w-4 h-4 text-amber-600" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-600 text-white text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Reserve Table Button */}
          <button
            onClick={onOpenReservation}
            className="hidden md:flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full bg-neutral-900 text-white hover:bg-amber-600 transition-colors shadow-sm"
          >
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
            <span>Reserve Table</span>
          </button>

          {/* Admin Dashboard */}
          <button
            onClick={onOpenAdmin}
            className={`p-2 rounded-full border transition-colors ${
              isDarkMode ? 'border-neutral-700 text-neutral-300 hover:bg-neutral-800' : 'border-neutral-200 text-neutral-700 hover:bg-neutral-50'
            }`}
            title="Admin Dashboard"
          >
            <ShieldCheck className="w-4 h-4 text-amber-600" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className={`lg:hidden absolute top-full left-0 right-0 border-b shadow-xl p-5 transition-all ${
          isDarkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-white border-neutral-200 text-neutral-900'
        }`}>
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium py-1 hover:text-amber-600 transition-colors border-b border-neutral-100 dark:border-neutral-800 pb-2"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-3">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenReservation(); }}
                className="w-full py-2.5 rounded-full bg-amber-600 text-white font-semibold text-sm flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve a Table</span>
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenQrMenu(); }}
                className="w-full py-2 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 font-semibold text-xs flex items-center justify-center gap-2 border border-amber-300/30"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>View QR Code Menu</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
