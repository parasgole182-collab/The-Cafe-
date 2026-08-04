import React, { useState } from 'react';
import { MenuItem, Order, TableReservation } from '../types/cafe';
import { X, ShieldCheck, Utensils, Calendar, ShoppingBag, BarChart3, Plus, Trash2, CheckCircle, TrendingUp, DollarSign } from 'lucide-react';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  menuItems: MenuItem[];
  onAddMenuItem: (item: MenuItem) => void;
  onDeleteMenuItem: (id: string) => void;
  orders: Order[];
  reservations: TableReservation[];
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  isOpen,
  onClose,
  menuItems,
  onAddMenuItem,
  onDeleteMenuItem,
  orders,
  reservations,
  onUpdateOrderStatus
}) => {
  const [activeTab, setActiveTab] = useState<'analytics' | 'menu' | 'orders' | 'reservations'>('analytics');
  
  // New Menu Item state
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<MenuItem['category']>('Coffee');
  const [newPrice, setNewPrice] = useState(200);
  const [newDesc, setNewDesc] = useState('');
  const [newImage, setNewImage] = useState('https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop');
  const [newIsVeg, setNewIsVeg] = useState(true);

  if (!isOpen) return null;

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0) + 18450; // Base revenue demo
  const totalOrdersCount = orders.length + 42;
  const totalReservationsCount = reservations.length + 18;

  const handleCreateMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return;

    const newItem: MenuItem = {
      id: `mi_${Date.now()}`,
      name: newName,
      category: newCategory,
      price: Number(newPrice),
      description: newDesc || 'Freshly prepared luxury café delight.',
      image: newImage,
      isVeg: newIsVeg,
      isPopular: true
    };

    onAddMenuItem(newItem);
    setNewName('');
    setNewDesc('');
    alert('Menu item added successfully!');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4">
      <div className="max-w-6xl w-full bg-white rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden relative flex flex-col h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-neutral-200 flex items-center justify-between bg-neutral-900 text-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-xl">Cafe Admin Dashboard</h3>
              <p className="text-xs text-neutral-400">THE CAFE & ROOFTOP • Owner Portal</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-neutral-800 transition-colors">
            <X className="w-5 h-5 text-neutral-300" />
          </button>
        </div>

        {/* Admin Navigation Tabs */}
        <div className="flex items-center gap-2 px-6 py-3 bg-[#fbfbf9] border-b border-neutral-200 shrink-0 overflow-x-auto">
          {[
            { id: 'analytics', label: 'Sales & Analytics', icon: BarChart3 },
            { id: 'orders', label: `Manage Orders (${orders.length})`, icon: ShoppingBag },
            { id: 'reservations', label: `Table Reservations (${reservations.length})`, icon: Calendar },
            { id: 'menu', label: `Menu Items (${menuItems.length})`, icon: Utensils },
          ].map((tab) => {
            const IconC = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-neutral-900 text-white shadow-md'
                    : 'bg-white text-neutral-700 hover:bg-neutral-100 border border-neutral-200'
                }`}
              >
                <IconC className={`w-4 h-4 ${activeTab === tab.id ? 'text-amber-400' : 'text-neutral-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="flex-grow overflow-y-auto p-6 bg-[#fbfbf9]">
          
          {/* ANALYTICS TAB */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold uppercase text-neutral-500 tracking-wider">Total Revenue</span>
                    <DollarSign className="w-5 h-5 text-amber-600" />
                  </div>
                  <div className="font-serif text-3xl font-bold text-neutral-900 mb-1">₹{totalRevenue.toLocaleString()}</div>
                  <div className="text-xs text-emerald-600 flex items-center gap-1 font-medium"><TrendingUp className="w-3.5 h-3.5" /> +18.4% from last week</div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold uppercase text-neutral-500 tracking-wider">Online Orders</span>
                    <ShoppingBag className="w-5 h-5 text-amber-600" />
                  </div>
                  <div className="font-serif text-3xl font-bold text-neutral-900 mb-1">{totalOrdersCount}</div>
                  <div className="text-xs text-neutral-500">Processed successfully in Bhandara</div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold uppercase text-neutral-500 tracking-wider">Table Bookings</span>
                    <Calendar className="w-5 h-5 text-amber-600" />
                  </div>
                  <div className="font-serif text-3xl font-bold text-neutral-900 mb-1">{totalReservationsCount}</div>
                  <div className="text-xs text-neutral-500">Confirmed rooftop & indoor tables</div>
                </div>
              </div>

              {/* Sales Chart Mockup */}
              <div className="bg-white p-8 rounded-2xl border border-neutral-200 shadow-sm">
                <h4 className="font-serif font-bold text-lg mb-6">Weekly Revenue Performance (₹)</h4>
                <div className="h-64 flex items-end justify-between gap-4 pt-4 border-b border-neutral-200">
                  {[
                    { day: 'Mon', val: 14200 },
                    { day: 'Tue', val: 18900 },
                    { day: 'Wed', val: 16500 },
                    { day: 'Thu', val: 22400 },
                    { day: 'Fri', val: 34000 },
                    { day: 'Sat', val: 48500 },
                    { day: 'Sun', val: 52000 },
                  ].map((bar, idx) => (
                    <div key={idx} className="flex flex-col items-center flex-grow gap-2">
                      <div className="text-[10px] text-neutral-500 font-mono">₹{bar.val}</div>
                      <div 
                        className="w-full max-w-[48px] bg-gradient-to-t from-amber-600 to-yellow-400 rounded-t-lg transition-all hover:brightness-110"
                        style={{ height: `${(bar.val / 55000) * 100}%` }}
                      />
                      <span className="text-xs font-semibold text-neutral-600 mt-2">{bar.day}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h4 className="font-serif font-bold text-lg mb-2">Customer Online Orders</h4>
              {orders.length === 0 ? (
                <div className="bg-white p-12 text-center rounded-2xl border border-neutral-200 text-neutral-500">
                  No online orders placed yet in this session. Orders placed through checkout will appear here instantly.
                </div>
              ) : (
                orders.map((ord) => (
                  <div key={ord.id} className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-bold text-base text-neutral-900">#{ord.id}</span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800">{ord.orderType}</span>
                        <span className="text-xs text-neutral-500">{ord.createdAt}</span>
                      </div>
                      <div className="text-xs text-neutral-600 space-y-0.5">
                        <p><strong>Customer:</strong> {ord.customerName} ({ord.phone})</p>
                        <p><strong>Address:</strong> {ord.address}</p>
                        <p><strong>Payment:</strong> {ord.paymentMethod} • <strong className="text-amber-600">₹{ord.totalAmount}</strong></p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                      <select
                        value={ord.status}
                        onChange={(e) => onUpdateOrderStatus(ord.id, e.target.value as any)}
                        className="px-4 py-2 rounded-xl border border-neutral-200 text-xs font-semibold bg-white focus:outline-none focus:border-amber-600"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Preparing">Preparing in Kitchen</option>
                        <option value="Out for Delivery">Out for Delivery</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* RESERVATIONS TAB */}
          {activeTab === 'reservations' && (
            <div className="space-y-4">
              <h4 className="font-serif font-bold text-lg mb-2">Table Reservations</h4>
              {reservations.length === 0 ? (
                <div className="bg-white p-12 text-center rounded-2xl border border-neutral-200 text-neutral-500">
                  No table reservations made yet in this session.
                </div>
              ) : (
                reservations.map((res) => (
                  <div key={res.id} className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-bold text-base text-neutral-900">#{res.id}</span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700">{res.seatingArea}</span>
                        <span className="text-xs text-neutral-500">{res.date} at {res.time}</span>
                      </div>
                      <div className="text-xs text-neutral-600 space-y-0.5">
                        <p><strong>Guest:</strong> {res.name} ({res.phone}) - {res.guests} Guests</p>
                        <p><strong>Occasion:</strong> {res.occasion} {res.specialRequest ? `| Note: ${res.specialRequest}` : ''}</p>
                      </div>
                    </div>

                    <div className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                      Confirmed
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* MENU MANAGEMENT TAB */}
          {activeTab === 'menu' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Add Menu Item Form */}
              <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm h-fit">
                <h4 className="font-serif font-bold text-base mb-4">Add New Menu Item</h4>
                <form onSubmit={handleCreateMenuItem} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-neutral-700 mb-1">Item Name</label>
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="e.g. Truffle Cold Brew"
                      className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-neutral-700 mb-1">Category</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs bg-white"
                    >
                      {['Coffee', 'Tea', 'Cold Coffee', 'Mocktails', 'Pizza', 'Burger', 'Pasta', 'Sandwich', 'Chinese', 'Continental', 'Desserts', 'Cakes', 'Brownies', 'Ice Cream', 'Milkshakes'].map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-neutral-700 mb-1">Price (₹)</label>
                    <input
                      type="number"
                      required
                      value={newPrice}
                      onChange={(e) => setNewPrice(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-neutral-700 mb-1">Image URL</label>
                    <input
                      type="url"
                      required
                      value={newImage}
                      onChange={(e) => setNewImage(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-neutral-700 mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={newDesc}
                      onChange={(e) => setNewDesc(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-neutral-900 text-white font-bold uppercase tracking-wider text-xs hover:bg-amber-600 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4 text-amber-400" />
                    <span>Add Item to Menu</span>
                  </button>
                </form>
              </div>

              {/* Existing Menu Items List */}
              <div className="lg:col-span-2 space-y-3">
                <h4 className="font-serif font-bold text-lg mb-2">Existing Menu Items ({menuItems.length})</h4>
                <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                  {menuItems.map((item) => (
                    <div key={item.id} className="bg-white p-4 rounded-xl border border-neutral-200 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                        <div>
                          <h5 className="font-serif font-bold text-sm text-neutral-900">{item.name}</h5>
                          <div className="text-xs text-neutral-500">{item.category} • <strong className="text-amber-600">₹{item.price}</strong></div>
                        </div>
                      </div>
                      <button
                        onClick={() => onDeleteMenuItem(item.id)}
                        className="p-2 text-neutral-400 hover:text-rose-600 transition-colors"
                        title="Delete menu item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
