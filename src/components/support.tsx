import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  ArrowRight, 
  MessageCircle, 
  Phone, 
  Mail,
  Send,
  Search,
  ChevronDown,
  ChevronUp,
  Clock,
  CheckCircle,
  HelpCircle,
  User,
  Bot
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ScrollArea } from "@/components/ui/scroll-area";

const faqCategories = [
  {
    id: "orders",
    title: "الطلبات والتوصيل",
    questions: [
      {
        id: 1,
        question: "كيف يمكنني تتبع طلبي؟",
        answer: "يمكنك تتبع طلبك من خلال الذهاب إلى قسم 'طلباتي' في التطبيق، أو استخدام رقم التتبع المرسل إليك عبر الرسائل النصية."
      },
      {
        id: 2,
        question: "ما هي أوقات التوصيل المتاحة؟",
        answer: "نوفر خدمة التوصيل من الساعة 8 صباحاً حتى 10 مساءً، 7 أيام في الأسبوع. كما نوفر خدمة التوصيل السريع خلال ساعتين في المدن الرئيسية."
      },
      {
        id: 3,
        question: "هل يمكنني تغيير عنوان التوصيل بعد تأكيد الطلب؟",
        answer: "يمكنك تغيير عنوان التوصيل خلال 30 دقيقة من تأكيد الطلب، بعد ذلك يرجى التواصل مع خدمة العملاء."
      }
    ]
  },
  {
    id: "payments",
    title: "الدفع والفواتير",
    questions: [
      {
        id: 4,
        question: "ما هي طرق الدفع المتاحة؟",
        answer: "نقبل جميع البطاقات الائتمانية (فيزا، ماستركارد)، مدى، أبل باي، والدفع عند الاستلام في بعض المناطق."
      },
      {
        id: 5,
        question: "هل معلومات الدفع آمنة؟",
        answer: "نعم، نستخدم أحدث تقنيات التشفير وأنظمة الأمان المعتمدة دولياً لحماية معلوماتك المالية."
      },
      {
        id: 6,
        question: "كيف يمكنني الحصول على فاتورة؟",
        answer: "يتم إرسال الفاتورة تلقائياً إلى بريدك الإلكتروني بعد تأكيد الطلب، كما يمكنك تحميلها من قسم 'طلباتي'."
      }
    ]
  },
  {
    id: "gifts",
    title: "الهدايا والتخصيص",
    questions: [
      {
        id: 7,
        question: "كيف يعمل مساعد اختيار الهدية الذكي؟",
        answer: "مساعد GiftGPT يستخدم الذكاء الاصطناعي لتحليل إجاباتك على أسئلة بسيطة حول المناسبة والشخص المستهدف ليقترح عليك أفضل الهدايا المناسبة."
      },
      {
        id: 8,
        question: "هل يمكنني إضافة رسالة شخصية للهدية؟",
        answer: "نعم، يمكنك إضافة رسالة نصية، صوتية، أو حتى فيديو قصير مع هديتك من خلال خدمة تصميم الهدية."
      },
      {
        id: 9,
        question: "كيف تعمل الهدايا الجماعية؟",
        answer: "يمكنك إنشاء هدية جماعية ومشاركة الرابط مع الأصدقاء ليساهموا في تكلفة الهدية. سيتم شراء الهدية تلقائياً عند الوصول للمبلغ المطلوب."
      }
    ]
  }
];

const chatMessages = [
  {
    id: 1,
    type: "bot",
    message: "مرحباً! أنا مساعد هديتي الذكي. كيف يمكنني مساعدتك اليوم؟",
    timestamp: "10:30"
  },
  {
    id: 2,
    type: "user",
    message: "أريد الاستفسار عن طلبي رقم ORD-2024-002",
    timestamp: "10:31"
  },
  {
    id: 3,
    type: "bot",
    message: "بالطبع! طلبك رقم ORD-2024-002 حالياً قيد التوصيل ومن المتوقع وصوله اليوم قبل الساعة 6 مساءً. هل تريد تفاصيل أكثر؟",
    timestamp: "10:31"
  }
];

export default function Support() {
  const [activeTab, setActiveTab] = useState("faq");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState(chatMessages);
  const navigate = useNavigate();

  const filteredFAQs = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(q => 
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    
    const userMessage = {
      id: messages.length + 1,
      type: "user" as const,
      message: newMessage,
      timestamp: new Date().toLocaleTimeString('ar-SA', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    };
    
    setMessages(prev => [...prev, userMessage]);
    setNewMessage("");
    
    // Simulate bot response
    setTimeout(() => {
      const botMessage = {
        id: messages.length + 2,
        type: "bot" as const,
        message: "شكراً لك على رسالتك. سيقوم أحد ممثلي خدمة العملاء بالرد عليك في أقرب وقت ممكن.",
        timestamp: new Date().toLocaleTimeString('ar-SA', { 
          hour: '2-digit', 
          minute: '2-digit' 
        })
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="glass-dark sticky top-0 z-40 border-b border-white/10">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/")}
              className="text-muted-foreground"
            >
              <ArrowRight className="h-4 w-4 ml-2" />
              العودة
            </Button>
            <div className="text-center">
              <h1 className="text-lg font-bold text-gradient">الدعم والمساعدة</h1>
              <p className="text-xs text-muted-foreground">نحن هنا لمساعدتك</p>
            </div>
            <div></div>
          </div>
        </div>
      </div>

      <div className="px-4 py-6">
        {/* Quick Contact Cards */}
        <div className="grid grid-cols-1 gap-4 mb-6">
          <Card className="glass border-white/10 hover:shadow-glow transition-all duration-300">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 space-x-reverse">
                  <div className="w-10 h-10 rounded-xl gradient-purple flex items-center justify-center">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">اتصل بنا</h3>
                    <p className="text-sm text-muted-foreground">متاح 24/7</p>
                  </div>
                </div>
                <div className="text-left">
                  <p className="font-semibold text-primary">920012345</p>
                  <Badge className="gradient-green text-white text-xs">
                    <Clock className="h-3 w-3 ml-1" />
                    متاح الآن
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass border-white/10 hover:shadow-glow transition-all duration-300">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 space-x-reverse">
                  <div className="w-10 h-10 rounded-xl gradient-pink flex items-center justify-center">
                    <Mail className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">راسلنا</h3>
                    <p className="text-sm text-muted-foreground">الرد خلال ساعة</p>
                  </div>
                </div>
                <div className="text-left">
                  <p className="font-semibold text-primary">support@hediati.app</p>
                  <Badge variant="secondary" className="text-xs">
                    <CheckCircle className="h-3 w-3 ml-1" />
                    سريع
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 glass border-white/10 mb-6">
            <TabsTrigger value="faq">الأسئلة الشائعة</TabsTrigger>
            <TabsTrigger value="chat">المحادثة المباشرة</TabsTrigger>
          </TabsList>

          {/* FAQ Tab */}
          <TabsContent value="faq" className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="ابحث في الأسئلة الشائعة..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10 bg-muted/50 border-white/10 focus:border-primary/50"
              />
            </div>

            {/* FAQ Categories */}
            <div className="space-y-4">
              {filteredFAQs.map((category) => (
                <Card key={category.id} className="glass border-white/10">
                  <CardHeader>
                    <CardTitle className="flex items-center text-base">
                      <HelpCircle className="h-5 w-5 ml-2 text-primary" />
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {category.questions.map((faq) => (
                      <Collapsible
                        key={faq.id}
                        open={expandedFaq === faq.id}
                        onOpenChange={(open) => setExpandedFaq(open ? faq.id : null)}
                      >
                        <CollapsibleTrigger asChild>
                          <Button
                            variant="ghost"
                            className="w-full justify-between text-right p-3 h-auto hover:bg-white/5"
                          >
                            <span className="text-sm font-medium">{faq.question}</span>
                            {expandedFaq === faq.id ? (
                              <ChevronUp className="h-4 w-4" />
                            ) : (
                              <ChevronDown className="h-4 w-4" />
                            )}
                          </Button>
                        </CollapsibleTrigger>
                        <CollapsibleContent className="px-3 pb-3">
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {faq.answer}
                          </p>
                        </CollapsibleContent>
                      </Collapsible>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredFAQs.length === 0 && (
              <div className="text-center py-12">
                <HelpCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">لم نجد نتائج</h3>
                <p className="text-muted-foreground">جرب البحث بكلمات أخرى أو تواصل معنا مباشرة</p>
              </div>
            )}
          </TabsContent>

          {/* Chat Tab */}
          <TabsContent value="chat" className="space-y-4">
            <Card className="glass border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MessageCircle className="h-5 w-5 ml-2 text-primary" />
                  المحادثة المباشرة
                  <Badge className="gradient-green text-white text-xs mr-2">
                    متصل
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {/* Chat Messages */}
                <ScrollArea className="h-96 px-4">
                  <div className="space-y-4 py-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div className={`flex items-start space-x-2 space-x-reverse max-w-[80%] ${
                          message.type === "user" ? "flex-row-reverse" : ""
                        }`}>
                          <Avatar className="w-8 h-8">
                            {message.type === "bot" ? (
                              <div className="w-8 h-8 rounded-full gradient-mixed flex items-center justify-center">
                                <Bot className="h-4 w-4 text-white" />
                              </div>
                            ) : (
                              <>
                                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=user" />
                                <AvatarFallback>
                                  <User className="h-4 w-4" />
                                </AvatarFallback>
                              </>
                            )}
                          </Avatar>
                          <div className={`rounded-2xl px-4 py-2 ${
                            message.type === "user" 
                              ? "gradient-purple text-white" 
                              : "bg-muted/50 text-foreground"
                          }`}>
                            <p className="text-sm">{message.message}</p>
                            <p className={`text-xs mt-1 ${
                              message.type === "user" ? "text-white/70" : "text-muted-foreground"
                            }`}>
                              {message.timestamp}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>

                {/* Message Input */}
                <div className="border-t border-white/10 p-4">
                  <div className="flex space-x-2 space-x-reverse">
                    <Textarea
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="اكتب رسالتك هنا..."
                      className="flex-1 bg-muted/50 border-white/10 resize-none"
                      rows={2}
                      onKeyPress={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          sendMessage();
                        }
                      }}
                    />
                    <Button
                      onClick={sendMessage}
                      disabled={!newMessage.trim()}
                      className="gradient-mixed text-white self-end"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}