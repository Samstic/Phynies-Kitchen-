export interface MenuItem {
  id: string;
  name: string;
  price: number;
  currency: string;
  category: 'swallows' | 'rice' | 'grilled' | 'starters' | 'drinks';
  description: string;
  image: string;
  tag?: string; // e.g. "Signature", "Heritage", "Spicy", "Chef Special"
  spiciness?: 0 | 1 | 2 | 3;
}

export interface Branch {
  name: string;
  address: string;
  phone: string;
  mapEmbedUrl: string;
  mapNavUrl: string;
  hours: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  alt: string;
  image: string;
  category: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  selectedOptions?: string[];
}

export interface OrderDetails {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  branch: string;
  deliveryAddress?: string;
  notes?: string;
  cart: CartItem[];
  paymentMethod: 'cash_on_delivery' | 'card_at_branch' | 'bank_transfer';
}
