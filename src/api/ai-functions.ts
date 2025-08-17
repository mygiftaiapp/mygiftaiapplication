import { AIGiftSuggestion, AIPersonalizationData, AISearchQuery, AISearchResult, AIChatMessage, AIConversationContext } from '@/types/ai';
import { database } from '@/lib/database';

// Mock AI service - replace with actual AI integration
class AIService {
  private apiKey: string = import.meta.env.VITE_OPENAI_API_KEY || 'mock-key';
  private baseUrl: string = 'https://api.openai.com/v1';

  // Generate personalized gift suggestions
  async generateGiftSuggestions(params: {
    occasion: string;
    recipient: string;
    budget: number;
    interests?: string[];
    userId?: string;
  }): Promise<AIGiftSuggestion[]> {
    try {
      // Mock AI response - replace with actual AI call
      const mockSuggestions: AIGiftSuggestion[] = [
        {
          id: 'ai-gift-1',
          title: 'باقة ورود فاخرة مع شوكولاتة',
          description: 'باقة من الورود الحمراء الطبيعية مع علبة شوكولاتة بلجيكية فاخرة، مثالية لمناسبات الحب والاحتفال',
          price: 250,
          confidence: 95,
          category: 'ورود',
          image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&q=80',
          store: 'زهور الحب',
          tags: ['رومانسي', 'كلاسيكي', 'فاخر'],
          reasoning: 'تم اختيار هذه الهدية بناءً على المناسبة والميزانية المحددة. الورود الحمراء تعبر عن المشاعر الصادقة والشوكولاتة تضيف لمسة من الحلاوة.',
          personalizedFor: {
            occasion: params.occasion,
            recipient: params.recipient,
            interests: params.interests || [],
            budget: params.budget
          }
        },
        {
          id: 'ai-gift-2',
          title: 'ساعة ذكية رياضية متطورة',
          description: 'ساعة ذكية بأحدث التقنيات مع مراقب اللياقة البدنية ومقاومة للماء، مثالية للأشخاص النشطين',
          price: 450,
          confidence: 88,
          category: 'تكنولوجيا',
          image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&q=80',
          store: 'تك ستور',
          tags: ['تقني', 'رياضي', 'عملي'],
          reasoning: 'هذه الساعة الذكية تجمع بين التكنولوجيا والرياضة، مما يجعلها هدية مثالية للأشخاص الذين يهتمون بالصحة واللياقة.',
          personalizedFor: {
            occasion: params.occasion,
            recipient: params.recipient,
            interests: params.interests || [],
            budget: params.budget
          }
        },
        {
          id: 'ai-gift-3',
          title: 'مجموعة عناية بالبشرة الطبيعية',
          description: 'مجموعة منتجات عناية طبيعية للبشرة تحتوي على كريمات مرطبة وأقنعة مغذية من مكونات طبيعية',
          price: 180,
          confidence: 82,
          category: 'جمال',
          image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&q=80',
          store: 'بيوتي كير',
          tags: ['جمال', 'عناية', 'طبيعي'],
          reasoning: 'منتجات العناية الطبيعية تظهر الاهتمام بصحة وجمال المتلقي، وهي مناسبة لجميع أنواع البشرة.',
          personalizedFor: {
            occasion: params.occasion,
            recipient: params.recipient,
            interests: params.interests || [],
            budget: params.budget
          }
        }
      ];

      // Filter suggestions based on budget
      const filteredSuggestions = mockSuggestions.filter(suggestion => 
        suggestion.price <= params.budget * 1.2 // Allow 20% budget flexibility
      );

      // Track AI usage
      await database.trackEvent({
        type: 'user_action',
        userId: params.userId,
        sessionId: `session-${Date.now()}`,
        data: {
          action: 'ai_gift_suggestions',
          params,
          resultCount: filteredSuggestions.length
        },
        timestamp: new Date()
      });

      return filteredSuggestions;
    } catch (error) {
      console.error('Error generating gift suggestions:', error);
      return [];
    }
  }

  // AI-powered search
  async searchGifts(query: AISearchQuery): Promise<AISearchResult> {
    try {
      // Get products from database
      const products = await database.getProducts({
        category: query.filters.category,
        priceRange: query.filters.priceRange,
        search: query.query
      });

      // Convert products to AI suggestions with enhanced data
      const suggestions: AIGiftSuggestion[] = products.map(product => ({
        id: product.id,
        title: product.name,
        description: product.description,
        price: product.price,
        confidence: this.calculateRelevanceScore(product, query),
        category: product.category,
        image: product.images[0] || '',
        store: 'متجر افتراضي',
        tags: product.tags,
        reasoning: `تم العثور على هذا المنتج بناءً على بحثك عن \"${query.query}\"`
      }));

      // Generate search suggestions
      const searchSuggestions = this.generateSearchSuggestions(query.query);

      // Generate filters
      const filters = this.generateSearchFilters(suggestions);

      const result: AISearchResult = {
        results: suggestions.sort((a, b) => b.confidence - a.confidence),
        totalCount: suggestions.length,
        searchTime: Math.random() * 100 + 50, // Mock search time
        suggestions: searchSuggestions,
        filters
      };

      // Track search
      await database.trackEvent({
        type: 'search',
        userId: query.context.userId,
        sessionId: query.context.sessionId,
        data: {
          query: query.query,
          filters: query.filters,
          resultCount: result.totalCount
        },
        timestamp: new Date()
      });

      return result;
    } catch (error) {
      console.error('Error in AI search:', error);
      return {
        results: [],
        totalCount: 0,
        searchTime: 0,
        suggestions: [],
        filters: { categories: [], priceRanges: [], stores: [] }
      };
    }
  }

  // AI Chat Assistant
  async processChat(context: AIConversationContext, newMessage: string): Promise<{
    response: AIChatMessage;
    updatedContext: AIConversationContext;
    suggestions?: AIGiftSuggestion[];
  }> {
    try {
      // Analyze user message for intent and extract information
      const analysis = this.analyzeMessage(newMessage);
      
      // Update context with extracted information
      const updatedContext: AIConversationContext = {
        ...context,
        currentIntent: analysis.intent,
        extractedInfo: {
          ...context.extractedInfo,
          ...analysis.extractedInfo
        }
      };

      // Generate AI response
      let responseText = '';
      let suggestions: AIGiftSuggestion[] = [];

      switch (analysis.intent) {
        case 'gift_search':
          responseText = 'ممتاز! دعني أساعدك في العثور على الهدية المثالية. ';
          if (updatedContext.extractedInfo.occasion && updatedContext.extractedInfo.recipient) {
            suggestions = await this.generateGiftSuggestions({
              occasion: updatedContext.extractedInfo.occasion,
              recipient: updatedContext.extractedInfo.recipient,
              budget: updatedContext.extractedInfo.budget || 500,
              interests: updatedContext.extractedInfo.preferences,
              userId: updatedContext.userId
            });
            responseText += `وجدت ${suggestions.length} اقتراحات مناسبة لك:`;
          } else {
            responseText += 'أحتاج لمعرفة المزيد عن المناسبة والشخص المستهدف لأقدم لك أفضل الاقتراحات.';
          }
          break;
          
        case 'order_inquiry':
          responseText = 'يمكنني مساعدتك في الاستفسار عن طلبك. هل لديك رقم الطلب؟';
          break;
          
        case 'general_help':
          responseText = 'أنا هنا لمساعدتك! يمكنني مساعدتك في العثور على الهدايا، الاستفسار عن الطلبات، أو أي شيء آخر تحتاجه.';
          break;
          
        default:
          responseText = 'شكراً لك على رسالتك. كيف يمكنني مساعدتك اليوم؟';
      }

      const response: AIChatMessage = {
        id: `msg-${Date.now()}`,
        type: 'assistant',
        content: responseText,
        timestamp: new Date(),
        metadata: {
          suggestions,
          confidence: analysis.confidence,
          actions: analysis.suggestedActions
        }
      };

      // Add messages to context
      updatedContext.messages = [
        ...context.messages,
        {
          id: `msg-user-${Date.now()}`,
          type: 'user',
          content: newMessage,
          timestamp: new Date()
        },
        response
      ];

      return {
        response,
        updatedContext,
        suggestions: suggestions.length > 0 ? suggestions : undefined
      };
    } catch (error) {
      console.error('Error processing chat:', error);
      
      const errorResponse: AIChatMessage = {
        id: `msg-error-${Date.now()}`,
        type: 'assistant',
        content: 'عذراً، حدث خطأ في معالجة رسالتك. يرجى المحاولة مرة أخرى.',
        timestamp: new Date()
      };

      return {
        response: errorResponse,
        updatedContext: context
      };
    }
  }

  // Personalization engine
  async getPersonalizedRecommendations(userId: string): Promise<AIGiftSuggestion[]> {
    try {
      // Get user data and history
      const user = await database.getUser(userId);
      const orders = await database.getOrders(userId);
      const events = await database.getEvents(userId);

      if (!user) return [];

      // Analyze user behavior and preferences
      const personalizationData: AIPersonalizationData = {
        userId,
        preferences: {
          categories: this.extractPreferredCategories(orders),
          priceRange: this.calculatePriceRange(orders),
          occasions: events.map(e => e.type),
          styles: []
        },
        history: {
          purchases: orders.map(o => o.id),
          searches: [],
          favorites: []
        },
        demographics: {
          location: 'الرياض' // Mock data
        }
      };

      // Generate personalized recommendations
      const recommendations = await this.generatePersonalizedSuggestions(personalizationData);

      return recommendations;
    } catch (error) {
      console.error('Error getting personalized recommendations:', error);
      return [];
    }
  }

  // Helper methods
  private calculateRelevanceScore(product: any, query: AISearchQuery): number {
    let score = 50; // Base score

    // Boost score for exact matches
    if (product.name.toLowerCase().includes(query.query.toLowerCase())) {
      score += 30;
    }

    // Boost score for category matches
    if (query.filters.category && product.category === query.filters.category) {
      score += 20;
    }

    // Boost score for price range matches
    if (query.filters.priceRange) {
      const { min, max } = query.filters.priceRange;
      if (product.price >= min && product.price <= max) {
        score += 15;
      }
    }

    return Math.min(score, 100);
  }

  private generateSearchSuggestions(query: string): string[] {
    const suggestions = [
      'ورود حمراء',
      'شوكولاتة فاخرة',
      'ساعات ذكية',
      'عطور رجالية',
      'مجوهرات نسائية',
      'ألعاب أطفال',
      'كتب ثقافية',
      'هدايا رومانسية'
    ];

    return suggestions.filter(s => s.includes(query) || query.includes(s)).slice(0, 5);
  }

  private generateSearchFilters(suggestions: AIGiftSuggestion[]) {
    const categories = new Map<string, number>();
    const priceRanges = new Map<string, number>();
    const stores = new Map<string, number>();

    suggestions.forEach(suggestion => {
      // Count categories
      categories.set(suggestion.category, (categories.get(suggestion.category) || 0) + 1);
      
      // Count price ranges
      const priceRange = this.getPriceRange(suggestion.price);
      priceRanges.set(priceRange, (priceRanges.get(priceRange) || 0) + 1);
      
      // Count stores
      stores.set(suggestion.store, (stores.get(suggestion.store) || 0) + 1);
    });

    return {
      categories: Array.from(categories.entries()).map(([name, count]) => ({ name, count })),
      priceRanges: Array.from(priceRanges.entries()).map(([range, count]) => ({ range, count })),
      stores: Array.from(stores.entries()).map(([name, count]) => ({ name, count }))
    };
  }

  private getPriceRange(price: number): string {
    if (price < 100) return 'أقل من 100 ر.س';
    if (price < 300) return '100 - 300 ر.س';
    if (price < 500) return '300 - 500 ر.س';
    if (price < 1000) return '500 - 1000 ر.س';
    return 'أكثر من 1000 ر.س';
  }

  private analyzeMessage(message: string) {
    // Simple intent analysis - replace with actual NLP
    const lowerMessage = message.toLowerCase();
    
    let intent = 'general_help';
    let confidence = 0.5;
    let extractedInfo: any = {};
    let suggestedActions: string[] = [];

    if (lowerMessage.includes('هدية') || lowerMessage.includes('اقتراح') || lowerMessage.includes('أريد')) {
      intent = 'gift_search';
      confidence = 0.8;
      suggestedActions = ['show_gift_suggestions', 'ask_for_details'];
      
      // Extract occasion
      if (lowerMessage.includes('عيد ميلاد')) extractedInfo.occasion = 'عيد ميلاد';
      if (lowerMessage.includes('زواج')) extractedInfo.occasion = 'زواج';
      if (lowerMessage.includes('تخرج')) extractedInfo.occasion = 'تخرج';
      
      // Extract recipient
      if (lowerMessage.includes('أم') || lowerMessage.includes('والدة')) extractedInfo.recipient = 'الأم';
      if (lowerMessage.includes('أب') || lowerMessage.includes('والد')) extractedInfo.recipient = 'الأب';
      if (lowerMessage.includes('زوج')) extractedInfo.recipient = 'الزوج';
      if (lowerMessage.includes('صديق')) extractedInfo.recipient = 'صديق';
    }
    
    if (lowerMessage.includes('طلب') || lowerMessage.includes('استفسار')) {
      intent = 'order_inquiry';
      confidence = 0.9;
      suggestedActions = ['show_order_status', 'track_order'];
    }

    return { intent, confidence, extractedInfo, suggestedActions };
  }

  private extractPreferredCategories(orders: any[]): string[] {
    const categoryCount = new Map<string, number>();
    
    orders.forEach(order => {
      order.items?.forEach((item: any) => {
        const category = item.category || 'عام';
        categoryCount.set(category, (categoryCount.get(category) || 0) + 1);
      });
    });

    return Array.from(categoryCount.entries())
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3)
      .map(([category]) => category);
  }

  private calculatePriceRange(orders: any[]): { min: number; max: number } {
    if (orders.length === 0) return { min: 50, max: 500 };
    
    const prices = orders.map(order => order.totals?.total || 0);
    const avgPrice = prices.reduce((sum, price) => sum + price, 0) / prices.length;
    
    return {
      min: Math.max(50, avgPrice * 0.7),
      max: avgPrice * 1.5
    };
  }

  private async generatePersonalizedSuggestions(data: AIPersonalizationData): Promise<AIGiftSuggestion[]> {
    // Mock personalized suggestions based on user data
    const suggestions: AIGiftSuggestion[] = [
      {
        id: 'personalized-1',
        title: 'هدية مخصصة بناءً على تفضيلاتك',
        description: 'تم اختيار هذه الهدية خصيصاً لك بناءً على مشترياتك السابقة واهتماماتك',
        price: (data.preferences.priceRange.min + data.preferences.priceRange.max) / 2,
        confidence: 92,
        category: data.preferences.categories[0] || 'عام',
        image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&q=80',
        store: 'متجر مخصص',
        tags: ['مخصص', 'مناسب لك', 'مُوصى به'],
        reasoning: 'تم اختيار هذه الهدية بناءً على تحليل تفضيلاتك ومشترياتك السابقة'
      }
    ];

    return suggestions;
  }
}

// Export singleton instance
export const aiService = new AIService();

// Export utility functions
export const aiUtils = {
  formatConfidence: (confidence: number) => `${Math.round(confidence)}%`,
  
  categorizeGifts: (gifts: AIGiftSuggestion[]) => {
    const categories = new Map<string, AIGiftSuggestion[]>();
    
    gifts.forEach(gift => {
      if (!categories.has(gift.category)) {
        categories.set(gift.category, []);
      }
      categories.get(gift.category)!.push(gift);
    });
    
    return Object.fromEntries(categories);
  },
  
  sortByConfidence: (gifts: AIGiftSuggestion[]) => {
    return [...gifts].sort((a, b) => b.confidence - a.confidence);
  },
  
  filterByBudget: (gifts: AIGiftSuggestion[], budget: number, flexibility: number = 0.2) => {
    const maxPrice = budget * (1 + flexibility);
    return gifts.filter(gift => gift.price <= maxPrice);
  }
};