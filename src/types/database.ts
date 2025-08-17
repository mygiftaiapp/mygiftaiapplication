export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  role: "user" | "admin" | "store_owner";
  preferences: {
    language: string;
    currency: string;
    notifications: {
      email: boolean;
      sms: boolean;
      push: boolean;
    };
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface Store {
  id: string;
  name: string;
  description: string;
  logo: string;
  coverImage: string;
  ownerId: string;
  category: string;
  location: {
    address: string;
    city: string;
    coordinates: { lat: number; lng: number };
  };
  contact: {
    phone: string;
    email: string;
    website?: string;
  };
  settings: {
    isActive: boolean;
    deliveryRadius: number;
    minimumOrder: number;
    deliveryFee: number;
    estimatedDeliveryTime: string;
  };
  rating: {
    average: number;
    count: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface Product {
  id: string;
  storeId: string;
  name: string;
  description: string;
  images: string[];
  category: string;
  subcategory?: string;
  price: number;
  originalPrice?: number;
  currency: string;
  inventory: {
    quantity: number;
    isUnlimited: boolean;
    lowStockThreshold: number;
  };
  attributes: {
    [key: string]: string | number | boolean;
  };
  tags: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  id: string;
  userId: string;
  storeId: string;
  status:
    | "pending"
    | "confirmed"
    | "preparing"
    | "ready"
    | "delivering"
    | "delivered"
    | "cancelled";
  items: OrderItem[];
  totals: {
    subtotal: number;
    deliveryFee: number;
    tax: number;
    discount: number;
    total: number;
  };
  delivery: {
    address: string;
    coordinates?: { lat: number; lng: number };
    recipientName: string;
    recipientPhone: string;
    instructions?: string;
    scheduledFor?: Date;
    estimatedDelivery?: Date;
    actualDelivery?: Date;
  };
  payment: {
    method: string;
    status: "pending" | "paid" | "failed" | "refunded";
    transactionId?: string;
  };
  customization?: {
    giftWrap: boolean;
    message?: string;
    cardType?: string;
    specialInstructions?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  id: string;
  productId: string;
  quantity: number;
  price: number;
  customizations?: {
    [key: string]: string | number | boolean;
  };
}

export interface Event {
  id: string;
  userId: string;
  title: string;
  description?: string;
  type: string;
  date: Date;
  recipient: {
    name: string;
    relationship: string;
    preferences?: string[];
  };
  reminders: {
    enabled: boolean;
    daysBeforeEvent: number[];
  };
  giftHistory: {
    year: number;
    giftId?: string;
    notes?: string;
  }[];
  isRecurring: boolean;
  recurringPattern?: {
    frequency: "yearly" | "monthly";
    interval: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface GroupGift {
  id: string;
  organizerId: string;
  title: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  currency: string;
  deadline: Date;
  status: "active" | "completed" | "cancelled" | "expired";
  recipient: {
    name: string;
    occasion: string;
  };
  contributors: {
    userId: string;
    amount: number;
    message?: string;
    contributedAt: Date;
  }[];
  giftSelection?: {
    productId: string;
    customizations?: any;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  type:
    | "order_update"
    | "event_reminder"
    | "group_gift"
    | "promotion"
    | "system";
  title: string;
  message: string;
  data?: any;
  isRead: boolean;
  priority: "low" | "medium" | "high";
  expiresAt?: Date;
  createdAt: Date;
}

export interface Analytics {
  id: string;
  type: "page_view" | "product_view" | "search" | "purchase" | "user_action";
  userId?: string;
  sessionId: string;
  data: {
    [key: string]: any;
  };
  timestamp: Date;
}
