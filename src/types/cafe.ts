export interface MenuItem {
  id: string;
  name: string;
  category: 'Coffee' | 'Tea' | 'Cold Coffee' | 'Mocktails' | 'Pizza' | 'Burger' | 'Pasta' | 'Sandwich' | 'Chinese' | 'Continental' | 'Desserts' | 'Cakes' | 'Brownies' | 'Ice Cream' | 'Milkshakes';
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  isVeg: boolean;
  isPopular?: boolean;
  isChefSpecial?: boolean;
  calories?: string;
  tags?: string[];
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  selectedVariant?: string;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  items: CartItem[];
  totalAmount: number;
  discount: number;
  orderType: 'Delivery' | 'Pickup';
  paymentMethod: 'UPI' | 'Credit Card' | 'Debit Card' | 'Net Banking' | 'Cash on Delivery';
  status: 'Pending' | 'Preparing' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  createdAt: string;
}

export interface TableReservation {
  id: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  seatingArea: 'Indoor Luxury' | 'Rooftop Canopy' | 'Garden Terrace' | 'Private Family Booth';
  occasion?: string;
  specialRequest?: string;
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
  location: string;
  dishRecommended?: string;
}

export interface SpecialOffer {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  code: string;
  discount: string;
  image: string;
  validTill: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  category: 'Rooftop' | 'Ambiance' | 'Coffee' | 'Cuisine' | 'Events';
  image: string;
  caption: string;
}
