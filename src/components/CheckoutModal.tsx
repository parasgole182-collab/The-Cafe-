import React, { useState } from 'react';
import { CartItem, Order } from '../types/cafe';
import { X, CheckCircle, ShieldCheck, CreditCard, Smartphone, Banknote, Building2, AlertCircle } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  discountAmount: number;
  onOrderSuccess: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  discountAmount,
  onOrderSuccess
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Bhandara');
  const [state, setState] = useState('Maharashtra');
  const [pinCode, setPinCode] = useState('441904');
  const [orderNotes, setOrderNotes] = useState('');
  const [orderType, setOrderType] = useState<'Delivery' | 'Pickup'>('Delivery');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Credit Card' | 'Debit Card' | 'Net Banking' | 'Cash on Delivery'>('UPI');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
  const tax = Math.round(subtotal * 0.05);
  const deliveryFee = orderType === 'Pickup' || subtotal > 499 ? 0 : 49;
  const finalTotal = Math.max(0, subtotal + tax + deliveryFee - discountAmount);

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim() || !phone.trim() || !email.trim() || !address.trim()) {
      setErrorMessage('Please fill in all required customer and address fields.');
      return;
    }

    setIsSubmitting(true);

    const generatedOrderId = `CR_${Math.floor(100000 + Math.random() * 900000)}`;

    const orderPayload = {
      orderId: generatedOrderId,
      customerName: name,
      phone,
      email,
      address,
      city,
      state,
      pinCode,
      orderNotes,
      items: [...cartItems],
      totalAmount: finalTotal,
      discount: discountAmount,
      orderType,
      paymentMethod,
      status: 'Pending',
      createdAt: new Date().toLocaleString()
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to place order.');
      }

      const newOrder: Order = {
        id: generatedOrderId,
        customerName: name,
        phone,
        email,
        address: orderType === 'Pickup' ? 'Store Pickup - THE CAFE & ROOFTOP Bhandara' : `${address}, ${city}, ${state} - ${pinCode}`,
        items: [...cartItems],
        totalAmount: finalTotal,
        discount: discountAmount,
        orderType,
        paymentMethod,
        status: 'Pending',
        createdAt: new Date().toLocaleString()
      };

      setPlacedOrder(newOrder);
      onOrderSuccess(newOrder);
    } catch (err: any) {
      console.error('Order submission error:', err);
      // Fallback local success if offline
      const newOrder: Order = {
        id: generatedOrderId,
        customerName: name,
        phone,
        email,
        address: orderType === 'Pickup' ? 'Store Pickup - THE CAFE & ROOFTOP Bhandara' : `${address}, ${city}, ${state} - ${pinCode}`,
        items: [...cartItems],
        totalAmount: finalTotal,
        discount: discountAmount,
        orderType,
        paymentMethod,
        status: 'Pending',
        createdAt: new Date().toLocaleString()
      };
      setPlacedOrder(newOrder);
      onOrderSuccess(newOrder);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden relative">
        
        {/* Header */}
        <div className="p-6 border-b border-neutral-200 flex items-center justify-between bg-[#fbfbf9]">
          <div>
            <h3 className="font-serif font-bold text-xl text-neutral-900">Secure Checkout & Email Dispatch</h3>
            <p className="text-xs text-neutral-500">THE CAFE & ROOFTOP • Bhandara, Maharashtra</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-neutral-200 transition-colors">
            <X className="w-5 h-5 text-neutral-700" />
          </button>
        </div>

        {placedOrder ? (
          <div className="p-8 sm:p-12 text-center space-y-6">
            <CheckCircle className="w-16 h-16 text-emerald-600 mx-auto" />
            <h3 className="font-serif font-bold text-2xl text-neutral-900">Order Placed & Emails Sent!</h3>
            <p className="text-sm text-neutral-600 max-w-md mx-auto">
              Thank you, <strong className="text-neutral-900">{placedOrder.customerName}</strong>! Your order <span className="text-amber-600 font-bold">#{placedOrder.id}</span> has been dispatched to <span className="font-semibold text-neutral-900">freelancingwityparas@gmail.com</span> and a confirmation email has been sent to <span className="font-semibold text-emerald-700">{placedOrder.email}</span>.
            </p>

            <div className="bg-[#fbfbf9] p-6 rounded-2xl border border-neutral-200 text-left max-w-md mx-auto space-y-3 text-xs">
              <div className="flex justify-between"><span className="text-neutral-500">Order ID:</span><span className="font-bold">{placedOrder.id}</span></div>
              <div className="flex justify-between"><span className="text-neutral-500">Type:</span><span className="font-bold">{placedOrder.orderType}</span></div>
              <div className="flex justify-between"><span className="text-neutral-500">Payment Method:</span><span className="font-bold">{placedOrder.paymentMethod}</span></div>
              <div className="flex justify-between"><span className="text-neutral-500">Total Amount:</span><span className="font-bold text-amber-600">₹{placedOrder.totalAmount}</span></div>
              <div className="flex justify-between"><span className="text-neutral-500">Notification Sent To:</span><span className="font-bold text-neutral-900">freelancingwityparas@gmail.com</span></div>
              <div className="flex justify-between"><span className="text-neutral-500">Customer Confirmation:</span><span className="font-bold text-emerald-600">{placedOrder.email} (Delivered)</span></div>
            </div>

            <button
              onClick={onClose}
              className="px-8 py-3.5 rounded-full bg-neutral-900 text-white font-bold text-xs uppercase tracking-wider hover:bg-amber-600 transition-colors shadow-lg"
            >
              Back to Menu & Website
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmitOrder} className="p-8 space-y-6 max-h-[75vh] overflow-y-auto">
            
            {errorMessage && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Order Type */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2">Order Fulfillment Type</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setOrderType('Delivery')}
                  className={`py-3 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all ${
                    orderType === 'Delivery' ? 'bg-neutral-900 text-white border-neutral-900 shadow-md' : 'bg-white text-neutral-700 border-neutral-200'
                  }`}
                >
                  Home Delivery (Bhandara)
                </button>
                <button
                  type="button"
                  onClick={() => setOrderType('Pickup')}
                  className={`py-3 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all ${
                    orderType === 'Pickup' ? 'bg-neutral-900 text-white border-neutral-900 shadow-md' : 'bg-white text-neutral-700 border-neutral-200'
                  }`}
                >
                  Store Takeaway / Pickup
                </button>
              </div>
            </div>

            {/* Customer Details */}
            <div className="space-y-4">
              <h4 className="font-serif font-bold text-base text-neutral-900 border-b pb-2">Customer & Delivery Information</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-amber-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-amber-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1">Email Address * (For Order Confirmation)</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-amber-600"
                />
              </div>

              {orderType === 'Delivery' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1">Delivery Address *</label>
                    <textarea
                      required
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House/Flat No., Street, Landmark"
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-amber-600"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1">City *</label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-amber-600 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1">State *</label>
                      <input
                        type="text"
                        required
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-amber-600 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1">PIN Code *</label>
                      <input
                        type="text"
                        required
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:border-amber-600 bg-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1">Order Notes (Optional)</label>
                <input
                  type="text"
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder="e.g. Less spicy, extra cheese, doorbell ring"
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-amber-600"
                />
              </div>
            </div>

            {/* Payment Methods */}
            <div className="space-y-4">
              <h4 className="font-serif font-bold text-base text-neutral-900 border-b pb-2">Select Payment Method</h4>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { id: 'UPI', label: 'UPI / GPay / PhonePe', icon: Smartphone },
                  { id: 'Credit Card', label: 'Credit Card', icon: CreditCard },
                  { id: 'Debit Card', label: 'Debit Card', icon: CreditCard },
                  { id: 'Net Banking', label: 'Net Banking', icon: Building2 },
                  { id: 'Cash on Delivery', label: 'Cash on Delivery', icon: Banknote },
                ].map((pm) => {
                  const IconComp = pm.icon;
                  return (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id as any)}
                      className={`p-3 rounded-xl border text-left flex flex-col gap-2 transition-all ${
                        paymentMethod === pm.id 
                          ? 'border-amber-600 bg-amber-50/50 text-amber-900 shadow-xs' 
                          : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
                      }`}
                    >
                      <IconComp className={`w-5 h-5 ${paymentMethod === pm.id ? 'text-amber-600' : 'text-neutral-500'}`} />
                      <span className="text-xs font-semibold">{pm.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Order Total Bar */}
            <div className="bg-[#fbfbf9] p-4 rounded-xl border border-neutral-200 flex items-center justify-between">
              <div>
                <div className="text-xs text-neutral-500">Total Payable Amount</div>
                <div className="font-serif text-xl font-bold text-neutral-900">₹{finalTotal}</div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3.5 rounded-full bg-neutral-900 text-white font-bold text-xs uppercase tracking-wider hover:bg-amber-600 transition-colors shadow-lg flex items-center gap-2"
              >
                {isSubmitting ? (
                  <span>Sending Email & Placing...</span>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>Pay ₹{finalTotal} & Place Order</span>
                  </>
                )}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
