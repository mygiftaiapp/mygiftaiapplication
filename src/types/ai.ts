export interface AIGiftSuggestion {
  id: string;
  title: string;
  description: string;
  price: number;
  confidence: number;
  category: string;
  image: string;
  store: string;
  tags: string[];
  reasoning: string;
  personalizedFor?: {
    occasion: string;
    recipient: string;
    interests: string[];
    budget: number;
  };
}

export interface AIPersonalizationData {
  userId: string;
  preferences: {
    categories: string[];
    priceRange: { min: number; max: number };
    occasions: string[];
    styles: string[];
  };
  history: {
    purchases: string[];
    searches: string[];
    favorites: string[];
  };
  demographics: {
    age?: number;
    gender?: string;
    location?: string;
  };
}

export interface AIAnalytics {
  userBehavior: {
    clickThrough: number;
    conversionRate: number;
    averageOrderValue: number;
    sessionDuration: number;
  };
  giftTrends: {
    popularCategories: string[];
    seasonalTrends: { [key: string]: number };
    emergingProducts: string[];
  };
  recommendations: {
    accuracy: number;
    userSatisfaction: number;
    adoptionRate: number;
  };
}

export interface AISearchQuery {
  query: string;
  filters: {
    category?: string;
    priceRange?: { min: number; max: number };
    occasion?: string;
    recipient?: string;
  };
  context: {
    userId?: string;
    sessionId: string;
    timestamp: Date;
  };
}

export interface AISearchResult {
  results: AIGiftSuggestion[];
  totalCount: number;
  searchTime: number;
  suggestions: string[];
  filters: {
    categories: { name: string; count: number }[];
    priceRanges: { range: string; count: number }[];
    stores: { name: string; count: number }[];
  };
}

export interface AIChatMessage {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: Date;
  metadata?: {
    suggestions?: AIGiftSuggestion[];
    actions?: string[];
    confidence?: number;
  };
}

export interface AIConversationContext {
  sessionId: string;
  userId?: string;
  messages: AIChatMessage[];
  currentIntent?: string;
  extractedInfo: {
    occasion?: string;
    recipient?: string;
    budget?: number;
    preferences?: string[];
  };
}
