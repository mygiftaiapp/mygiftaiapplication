import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Search, 
  Gift, 
  Sparkles, 
  Store, 
  Users, 
  Calendar,
  Tag,
  Heart,
  Cake,
  Flower,
  Coffee,
  Gamepad2,
  Book,
  Shirt,
  Watch
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const todayOffers = [
  {
    id: 1,
    title: "خصم 50% على الورود",
    description: "باقات ورود طبيعية مع توصيل مجاني",
    discount: "50%",
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=400&q=80",
    store: "زهور الحب",
    originalPrice: 200,
    discountedPrice: 100,
  },
  {
    id: 2,
    title: "شوكولاتة فاخرة",
    description: "مجموعة شوكولاتة بلجيكية مميزة",
    discount: "30%",
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&q=80",
    store: "حلويات الملكة",
    originalPrice: 150,
    discountedPrice: 105,
  },
  {
    id: 3,
    title: "ساعات ذكية",
    description: "أحدث الساعات الذكية بتقنيات متطورة",
    discount: "25%",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
    store: "تك ستور",
    originalPrice: 800,
    discountedPrice: 600,
  },
];

const giftCategories = [
  { id: 1, name: "ورود", icon: Flower, color: "gradient-pink", count: 120 },
  { id: 2, name: "شوكولاتة", icon: Coffee, color: "gradient-yellow", count: 85 },
  { id: 3, name: "تحف", icon: Gift, color: "gradient-purple", count: 95 },
  { id: 4, name: "ألعاب", icon: Gamepad2, color: "gradient-mixed", count: 150 },
  { id: 5, name: "كتب", icon: Book, color: "gradient-purple", count: 200 },
  { id: 6, name: "ملابس", icon: Shirt, color: "gradient-pink", count: 300 },
  { id: 7, name: "ساعات", icon: Watch, color: "gradient-yellow", count: 75 },
  { id: 8, name: "عطور", icon: Heart, color: "gradient-mixed", count: 90 },
];

const upcomingEvents = [
  {
    id: 1,
    title: "عيد ميلاد أحمد",
    date: "2024-02-15",
    daysLeft: 3,
    type: "birthday",
    suggestions: ["ساعة ذكية", "كتاب", "عطر"],
  },
  {
    id: 2,
    title: "ذكرى زواج",
    date: "2024-02-20",
    daysLeft: 8,
    type: "anniversary",
    suggestions: ["ورود", "شوكولاتة", "عشاء رومانسي"],
  },
  {
    id: 3,
    title: "تخرج سارة",
    date: "2024-02-25",
    daysLeft: 13,
    type: "graduation",
    suggestions: ["مجوهرات", "باقة ورود", "هدية تذكارية"],
  },
];

const aiSuggestions = [
  {
    id: 1,
    title: "هدية مثالية لأمك",
    description: "باقة ورود مع شوكولاتة فاخرة",
    confidence: 95,
    price: 180,
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&q=80",
  },
  {
    id: 2,
    title: "هدية لصديقك المقرب",
    description: "ساعة رياضية ذكية",
    confidence: 88,
    price: 450,
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&q=80",
  },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="glass-dark sticky top-0 z-40 border-b border-white/10">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3 space-x-reverse">
              <div className="w-10 h-10 rounded-xl gradient-mixed flex items-center justify-center shadow-glow">
                <Gift className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gradient">هديتي</h1>
                <p className="text-xs text-muted-foreground">اكتشف الهدية المثالية</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/gift-assistant")}
              className="gradient-purple text-white hover:opacity-90"
            >
              <Sparkles className="h-4 w-4 ml-2" />
              مساعد الهدايا
            </Button>
          </div>
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="ابحث عن الهدية المثالية..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10 bg-muted/50 border-white/10 focus:border-primary/50"
            />
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-8">
        {/* Today's Offers */}
        <section className="animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold flex items-center">
              <Tag className="h-5 w-5 ml-2 text-primary" />
              عروض اليوم
            </h2>
            <Button variant="ghost" size="sm" className="text-primary">
              عرض الكل
            </Button>
          </div>
          
          <div className="flex space-x-4 space-x-reverse overflow-x-auto pb-4 custom-scrollbar">
            {todayOffers.map((offer) => (
              <Card key={offer.id} className="min-w-[280px] glass border-white/10 hover:shadow-glow transition-all duration-300">
                <CardContent className="p-0">
                  <div className="relative">
                    <img
                      src={offer.image}
                      alt={offer.title}
                      className="w-full h-32 object-cover rounded-t-lg"
                    />
                    <Badge className="absolute top-2 right-2 gradient-yellow text-black font-bold">
                      خصم {offer.discount}
                    </Badge>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold mb-1">{offer.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{offer.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <span className="text-lg font-bold text-primary">{offer.discountedPrice} ر.س</span>
                        <span className="text-sm text-muted-foreground line-through">{offer.originalPrice} ر.س</span>
                      </div>
                      <Button size="sm" className="gradient-purple text-white">
                        اشتري الآن
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Gift Categories */}
        <section className="animate-slide-up">
          <h2 className="text-lg font-bold mb-4 flex items-center">
            <Gift className="h-5 w-5 ml-2 text-primary" />
            أقسام الهدايا
          </h2>
          
          <div className="grid grid-cols-2 gap-4">
            {giftCategories.map((category) => {
              const Icon = category.icon;
              return (
                <Card 
                  key={category.id} 
                  className="glass border-white/10 hover:shadow-glow transition-all duration-300 cursor-pointer group"
                  onClick={() => navigate(`/stores?category=${category.id}`)}
                >
                  <CardContent className="p-4 text-center">
                    <div className={`w-12 h-12 rounded-xl ${category.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-semibold mb-1">{category.name}</h3>
                    <p className="text-xs text-muted-foreground">{category.count} منتج</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold flex items-center">
              <Calendar className="h-5 w-5 ml-2 text-primary" />
              مناسبات قريبة
            </h2>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-primary"
              onClick={() => navigate("/my-events")}
            >
              عرض الكل
            </Button>
          </div>
          
          <div className="space-y-3">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="glass border-white/10 hover:shadow-glow-pink transition-all duration-300">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 space-x-reverse mb-2">
                        <Cake className="h-4 w-4 text-secondary" />
                        <h3 className="font-semibold">{event.title}</h3>
                        <Badge variant="secondary" className="text-xs">
                          {event.daysLeft} أيام
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {event.suggestions.map((suggestion, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {suggestion}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="border-primary text-primary">
                      اختر هدية
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* AI Suggestions */}
        <section className="animate-scale-in">
          <h2 className="text-lg font-bold mb-4 flex items-center">
            <Sparkles className="h-5 w-5 ml-2 text-primary" />
            اقتراحات ذكية من الذكاء الاصطناعي
          </h2>
          
          <div className="space-y-4">
            {aiSuggestions.map((suggestion) => (
              <Card key={suggestion.id} className="glass border-white/10 hover:shadow-glow transition-all duration-300">
                <CardContent className="p-4">
                  <div className="flex space-x-4 space-x-reverse">
                    <img
                      src={suggestion.image}
                      alt={suggestion.title}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 space-x-reverse mb-1">
                        <h3 className="font-semibold">{suggestion.title}</h3>
                        <Badge className="gradient-purple text-white text-xs">
                          {suggestion.confidence}% مطابقة
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{suggestion.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-primary">{suggestion.price} ر.س</span>
                        <Button size="sm" className="gradient-mixed text-white">
                          اشتري الآن
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="animate-fade-in">
          <div className="grid grid-cols-2 gap-4">
            <Button
              onClick={() => navigate("/stores")}
              className="h-16 gradient-purple text-white hover:opacity-90 transition-opacity"
            >
              <Store className="h-6 w-6 ml-2" />
              تصفح المتاجر
            </Button>
            <Button
              onClick={() => navigate("/group-gift")}
              className="h-16 gradient-pink text-white hover:opacity-90 transition-opacity"
            >
              <Users className="h-6 w-6 ml-2" />
              هدية جماعية
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}