import React from 'react';
import { CartItem } from '../types/cafe';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, Tag } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  appliedCoupon: string;
  discountAmount: number;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  appliedCoupon,
  discountAmount,
  onProceedToCheckout
}) => {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
  const tax = Math.round(subtotal * 0.05); // 5% GST
  const deliveryFee = subtotal > 499 || subtotal === 0 ? 0 : 49;
  const finalTotal = Math.max(0, subtotal + tax + deliveryFee - discountAmount);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-neutral-950/70 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-6 border-b border-neutral-200 flex items-center justify-between bg-[#fbfbf9]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-amber-600" />
            <h3 className="font-serif font-bold text-lg text-neutral-900">Your Order Cart</h3>
            <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2 py-0.5 rounded-full">
              {cartItems.reduce((acc, ci) => acc + ci.quantity, 0)}
            </span>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-neutral-200 transition-colors">
            <X className="w-5 h-5 text-neutral-700" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-grow overflow-y-auto p-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-24">
              <ShoppingBag className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
              <h4 className="font-serif font-bold text-lg text-neutral-800 mb-1">Your cart is empty</h4>
              <p className="text-xs text-neutral-500 mb-6">Explore our gourmet menu and add your favorite dishes.</p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-neutral-900 text-white font-semibold text-xs uppercase tracking-wider hover:bg-amber-600 transition-colors"
              >
                Explore Menu
              </button>
            </div>
          ) : (
            cartItems.map((ci) => (
              <div key={ci.item.id} className="flex gap-4 p-4 rounded-xl bg-[#fbfbf9] border border-neutral-200 items-center">
                <img src={ci.item.image} alt={ci.item.name} className="w-16 h-16 rounded-lg object-cover shrink-0" />
                <div className="flex-grow">
                  <h4 className="font-serif font-bold text-sm text-neutral-900 line-clamp-1">{ci.item.name}</h4>
                  <div className="text-xs font-bold text-amber-600 mb-2">₹{ci.item.price} each</div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onUpdateQuantity(ci.item.id, -1)}
                      className="w-6 h-6 rounded-md bg-white border border-neutral-300 flex items-center justify-center hover:bg-neutral-100"
                    >
                      <Minus className="w-3 h-3 text-neutral-700" />
                    </button>
                    <span className="text-xs font-bold w-6 text-center">{ci.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(ci.item.id, 1)}
                      className="w-6 h-6 rounded-md bg-white border border-neutral-300 flex items-center justify-center hover:bg-neutral-100"
                    >
                      <Plus className="w-3 h-3 text-neutral-700" />
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-serif font-bold text-sm text-neutral-900 mb-3">
                    ₹{ci.item.price * ci.quantity}
                  </div>
                  <button
                    onClick={() => onRemoveItem(ci.item.id)}
                    className="text-neutral-400 hover:text-rose-600 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-neutral-200 bg-[#fbfbf9] space-y-3">
            {appliedCoupon && (
              <div className="flex items-center justify-between text-xs bg-amber-50 border border-amber-200 p-2.5 rounded-lg text-amber-800">
                <span className="flex items-center gap-1 font-semibold"><Tag className="w-3.5 h-3.5" /> Coupon Applied: {appliedCoupon}</span>
                <span className="font-bold">-₹{discountAmount}</span>
              </div>
            )}

            <div className="space-y-1.5 text-xs text-neutral-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-neutral-900">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (5%)</span>
                <span className="font-semibold text-neutral-900">₹{tax}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee (Bhandara)</span>
                <span className="font-semibold text-neutral-900">{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Discount</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-neutral-200 font-serif text-base font-bold text-neutral-900">
                <span>Total Amount</span>
                <span className="text-amber-600">₹{finalTotal}</span>
              </div>
            </div>

            <button
              onClick={onProceedToCheckout}
              className="w-full py-4 rounded-full bg-neutral-900 text-white font-bold uppercase tracking-wider text-xs hover:bg-amber-600 transition-colors flex items-center justify-center gap-2 shadow-lg mt-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
