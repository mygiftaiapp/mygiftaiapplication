import {
  User,
  Store,
  Product,
  Order,
  Event,
  GroupGift,
  Notification,
  Analytics,
} from "@/types/database";

// Mock database implementation - replace with actual database connection
class Database {
  private users: Map<string, User> = new Map();
  private stores: Map<string, Store> = new Map();
  private products: Map<string, Product> = new Map();
  private orders: Map<string, Order> = new Map();
  private events: Map<string, Event> = new Map();
  private groupGifts: Map<string, GroupGift> = new Map();
  private notifications: Map<string, Notification> = new Map();
  private analytics: Analytics[] = [];

  // Initialize with mock data
  constructor() {
    this.initializeMockData();
  }

  private initializeMockData() {
    // Mock users
    const mockUser: User = {
      id: "user-1",
      email: "ahmed@example.com",
      name: "أحمد محمد",
      phone: "+966501234567",
      role: "user",
      preferences: {
        language: "ar",
        currency: "SAR",
        notifications: {
          email: true,
          sms: true,
          push: true,
        },
      },
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(mockUser.id, mockUser);

    // Mock stores
    const mockStore: Store = {
      id: "store-1",
      name: "زهور الحب",
      description: "متجر متخصص في الورود والهدايا الرومانسية",
      logo: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=200&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=800&q=80",
      ownerId: "owner-1",
      category: "ورود",
      location: {
        address: "الرياض، حي النرجس",
        city: "الرياض",
        coordinates: { lat: 24.7136, lng: 46.6753 },
      },
      contact: {
        phone: "+966501234567",
        email: "info@flowers.com",
      },
      settings: {
        isActive: true,
        deliveryRadius: 50,
        minimumOrder: 50,
        deliveryFee: 15,
        estimatedDeliveryTime: "2 ساعة",
      },
      rating: {
        average: 4.8,
        count: 245,
      },
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.stores.set(mockStore.id, mockStore);
  }

  // User operations
  async getUser(id: string): Promise<User | null> {
    return this.users.get(id) || null;
  }

  async createUser(
    userData: Omit<User, "id" | "createdAt" | "updatedAt">,
  ): Promise<User> {
    const user: User = {
      ...userData,
      id: `user-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(user.id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | null> {
    const user = this.users.get(id);
    if (!user) return null;

    const updatedUser = { ...user, ...updates, updatedAt: new Date() };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Store operations
  async getStores(filters?: {
    category?: string;
    city?: string;
  }): Promise<Store[]> {
    let stores = Array.from(this.stores.values());

    if (filters?.category) {
      stores = stores.filter((store) => store.category === filters.category);
    }

    if (filters?.city) {
      stores = stores.filter((store) => store.location.city === filters.city);
    }

    return stores;
  }

  async getStore(id: string): Promise<Store | null> {
    return this.stores.get(id) || null;
  }

  // Product operations
  async getProducts(filters?: {
    storeId?: string;
    category?: string;
    priceRange?: { min: number; max: number };
    search?: string;
  }): Promise<Product[]> {
    let products = Array.from(this.products.values());

    if (filters?.storeId) {
      products = products.filter(
        (product) => product.storeId === filters.storeId,
      );
    }

    if (filters?.category) {
      products = products.filter(
        (product) => product.category === filters.category,
      );
    }

    if (filters?.priceRange) {
      products = products.filter(
        (product) =>
          product.price >= filters.priceRange!.min &&
          product.price <= filters.priceRange!.max,
      );
    }

    if (filters?.search) {
      const searchTerm = filters.search.toLowerCase();
      products = products.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm) ||
          product.description.toLowerCase().includes(searchTerm) ||
          product.tags.some((tag) => tag.toLowerCase().includes(searchTerm)),
      );
    }

    return products;
  }

  // Order operations
  async createOrder(
    orderData: Omit<Order, "id" | "createdAt" | "updatedAt">,
  ): Promise<Order> {
    const order: Order = {
      ...orderData,
      id: `order-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.orders.set(order.id, order);
    return order;
  }

  async getOrders(userId: string): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(
      (order) => order.userId === userId,
    );
  }

  async updateOrderStatus(
    orderId: string,
    status: Order["status"],
  ): Promise<Order | null> {
    const order = this.orders.get(orderId);
    if (!order) return null;

    order.status = status;
    order.updatedAt = new Date();
    this.orders.set(orderId, order);
    return order;
  }

  // Event operations
  async getEvents(userId: string): Promise<Event[]> {
    return Array.from(this.events.values()).filter(
      (event) => event.userId === userId,
    );
  }

  async createEvent(
    eventData: Omit<Event, "id" | "createdAt" | "updatedAt">,
  ): Promise<Event> {
    const event: Event = {
      ...eventData,
      id: `event-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.events.set(event.id, event);
    return event;
  }

  // Group Gift operations
  async getGroupGifts(userId: string): Promise<GroupGift[]> {
    return Array.from(this.groupGifts.values()).filter(
      (gift) =>
        gift.organizerId === userId ||
        gift.contributors.some((c) => c.userId === userId),
    );
  }

  async createGroupGift(
    giftData: Omit<GroupGift, "id" | "createdAt" | "updatedAt">,
  ): Promise<GroupGift> {
    const groupGift: GroupGift = {
      ...giftData,
      id: `group-gift-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.groupGifts.set(groupGift.id, groupGift);
    return groupGift;
  }

  // Notification operations
  async getNotifications(userId: string): Promise<Notification[]> {
    return Array.from(this.notifications.values())
      .filter((notification) => notification.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async createNotification(
    notificationData: Omit<Notification, "id" | "createdAt">,
  ): Promise<Notification> {
    const notification: Notification = {
      ...notificationData,
      id: `notification-${Date.now()}`,
      createdAt: new Date(),
    };
    this.notifications.set(notification.id, notification);
    return notification;
  }

  async markNotificationAsRead(id: string): Promise<boolean> {
    const notification = this.notifications.get(id);
    if (!notification) return false;

    notification.isRead = true;
    this.notifications.set(id, notification);
    return true;
  }

  // Analytics operations
  async trackEvent(eventData: Omit<Analytics, "id">): Promise<void> {
    const analyticsEvent: Analytics = {
      ...eventData,
      id: `analytics-${Date.now()}`,
    };
    this.analytics.push(analyticsEvent);
  }

  async getAnalytics(filters?: {
    type?: Analytics["type"];
    userId?: string;
    dateRange?: { start: Date; end: Date };
  }): Promise<Analytics[]> {
    let events = [...this.analytics];

    if (filters?.type) {
      events = events.filter((event) => event.type === filters.type);
    }

    if (filters?.userId) {
      events = events.filter((event) => event.userId === filters.userId);
    }

    if (filters?.dateRange) {
      events = events.filter(
        (event) =>
          event.timestamp >= filters.dateRange!.start &&
          event.timestamp <= filters.dateRange!.end,
      );
    }

    return events;
  }
}

// Singleton instance
export const database = new Database();

// Helper functions
export const dbHelpers = {
  generateId: (prefix: string) =>
    `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,

  validateEmail: (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  validatePhone: (phone: string) => {
    const phoneRegex = /^\+966[0-9]{9}$/;
    return phoneRegex.test(phone);
  },

  formatCurrency: (amount: number, currency: string = "SAR") => {
    return new Intl.NumberFormat("ar-SA", {
      style: "currency",
      currency: currency,
    }).format(amount);
  },

  formatDate: (date: Date, locale: string = "ar-SA") => {
    return new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  },
};
