import { useState, useEffect } from 'react';
import { Send, Sparkles, Gift, Heart, Star, ShoppingBag, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/components/ui/use-toast';
import { aiService } from '@/api/ai-functions';
import { AIChatMessage, AIConversationContext, AIGiftSuggestion } from '@/types/ai';
import { useAuth } from './auth/auth-provider';

export default function GiftAssistant() {
  const [messages, setMessages] = useState<AIChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<AIGiftSuggestion[]>([]);
  const [conversationContext, setConversationContext] = useState<AIConversationContext>({
    sessionId: `session-${Date.now()}`,
    messages: [],
    extractedInfo: {}
  });

  const { user } = useAuth();
  const { toast } = useToast();

  // Initialize conversation
  useEffect(() => {
    const welcomeMessage: AIChatMessage = {
      id: 'welcome',
      type: 'assistant',
      content: 'مرحباً بك في مساعد الهدايا الذكي! 🎁\n\nأنا هنا لمساعدتك في العثور على الهدية المثالية. أخبرني عن:\n• المناسبة\n• الشخص المستهدف\n• ميزانيتك\n• أي تفضيلات خاصة',
      timestamp: new Date()
    };
    
    setMessages([welcomeMessage]);
    setConversationContext(prev => ({
      ...prev,
      userId: user?.id,
      messages: [welcomeMessage]
    }));
  }, [user]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || loading) return;

    const userMessage: AIChatMessage = {
      id: `user-${Date.now()}`,
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setLoading(true);

    try {
      const result = await aiService.processChat(conversationContext, inputMessage);
      
      setMessages(prev => [...prev, result.response]);
      setConversationContext(result.updatedContext);
      
      if (result.suggestions && result.suggestions.length > 0) {
        setSuggestions(result.suggestions);
      }
    } catch (error) {
      toast({
        title: 'خطأ في المساعد الذكي',
        description: 'حدث خطأ أثناء معالجة رسالتك',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleQuickQuestion = async (question: string) => {
    setInputMessage(question);
    setTimeout(() => handleSendMessage(), 100);
  };

  const quickQuestions = [
    'أريد هدية لعيد ميلاد أمي',
    'هدية رومانسية لزوجتي',
    'هدية تخرج لصديقي',
    'هدية للأطفال',
    'هدايا فاخرة',
    'هدايا بميزانية محدودة'
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 glass-dark border-b border-white/10">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="w-10 h-10 rounded-xl gradient-mixed flex items-center justify-center shadow-glow">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gradient">مساعد الهدايا الذكي</h1>
              <p className="text-sm text-muted-foreground">GiftGPT - مدعوم بالذكاء الاصطناعي</p>
            </div>
          </div>
          <Badge className="gradient-purple text-white">AI</Badge>
        </div>
      </div>

      <div className="container mx-auto p-4 space-y-6">
        {/* Quick Questions */}
        {messages.length <= 1 && (
          <Card className="glass border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 space-x-reverse">
                <Wand2 className="h-5 w-5 text-primary" />
                <span>أسئلة سريعة</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {quickQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="justify-start h-auto p-3 text-right border-white/10 hover:bg-primary/10"
                    onClick={() => handleQuickQuestion(question)}
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Chat Messages */}
        <Card className="glass border-white/10">
          <CardContent className="p-0">
            <ScrollArea className="h-96 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-2xl ${
                        message.type === 'user'
                          ? 'gradient-mixed text-white'
                          : 'bg-muted/50 border border-white/10'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{message.content}</p>
                      {message.metadata?.confidence && (
                        <div className="mt-2 text-xs opacity-70">
                          الثقة: {Math.round(message.metadata.confidence * 100)}%
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-muted/50 border border-white/10 p-3 rounded-2xl">
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                        <span className="text-sm">المساعد يفكر...</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* AI Suggestions */}
        {suggestions.length > 0 && (
          <Card className="glass border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 space-x-reverse">
                <Gift className="h-5 w-5 text-primary" />
                <span>اقتراحات الذكاء الاصطناعي</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {suggestions.map((suggestion) => (
                  <Card key={suggestion.id} className="border-white/10 hover:border-primary/50 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3 space-x-reverse">
                        <img
                          src={suggestion.image}
                          alt={suggestion.title}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-sm mb-1 line-clamp-2">
                            {suggestion.title}
                          </h3>
                          <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                            {suggestion.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-primary">
                              {suggestion.price} ر.س
                            </span>
                            <div className="flex items-center space-x-1 space-x-reverse">
                              <Star className="h-3 w-3 text-yellow-400 fill-current" />
                              <span className="text-xs">{suggestion.confidence}%</span>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {suggestion.tags.slice(0, 2).map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      <Separator className="my-3" />
                      <div className="flex space-x-2 space-x-reverse">
                        <Button size="sm" className="flex-1 gradient-mixed text-white">
                          <ShoppingBag className="h-4 w-4 ml-1" />
                          اطلب الآن
                        </Button>
                        <Button size="sm" variant="outline" className="border-white/10">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Input Area */}
        <Card className="glass border-white/10 sticky bottom-24">
          <CardContent className="p-4">
            <div className="flex space-x-2 space-x-reverse">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="اكتب رسالتك هنا..."
                className="flex-1 bg-muted/50 border-white/10"
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                disabled={loading}
              />
              <Button
                onClick={handleSendMessage}
                disabled={loading || !inputMessage.trim()}
                className="gradient-mixed text-white"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}