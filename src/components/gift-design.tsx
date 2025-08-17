import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  ArrowRight, 
  Package, 
  Image as ImageIcon, 
  Type, 
  Mic, 
  Video,
  Plus,
  Minus,
  ShoppingCart,
  Gift,
  Upload,
  Palette
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const giftProducts = [
  {
    id: 1,
    name: "باقة ورود حمراء",
    price: 120,
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=200&q=80",
    category: "ورود"
  },
  {
    id: 2,
    name: "شوكولاتة بلجيكية",
    price: 80,
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=200&q=80",
    category: "حلويات"
  },
  {
    id: 3,
    name: "عطر فاخر",
    price: 200,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=200&q=80",
    category: "عطور"
  },
  {
    id: 4,
    name: "بطاقة تهنئة",
    price: 15,
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=200&q=80",
    category: "بطاقات"
  },
  {
    id: 5,
    name: "دبدوب صغير",
    price: 45,
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=200&q=80",
    category: "ألعاب"
  },
  {
    id: 6,
    name: "شمعة معطرة",
    price: 35,
    image: "https://images.unsplash.com/photo-1602874801006-e26c4c9d9fb0?w=200&q=80",
    category: "ديكور"
  }
];

const packagingOptions = [
  {
    id: 1,
    name: "صندوق فاخر أسود",
    price: 25,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&q=80",
    description: "صندوق أنيق باللون الأسود مع شريط ذهبي"
  },
  {
    id: 2,
    name: "كيس هدايا وردي",
    price: 15,
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=200&q=80",
    description: "كيس هدايا جميل باللون الوردي"
  },
  {
    id: 3,
    name: "صندوق شفاف",
    price: 20,
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=200&q=80",
    description: "صندوق شفاف أنيق مع غطاء ملون"
  },
  {
    id: 4,
    name: "سلة خوص طبيعية",
    price: 30,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&q=80",
    description: "سلة من الخوص الطبيعي مع مقبض"
  }
];

export default function GiftDesign() {
  const [selectedProducts, setSelectedProducts] = useState<{[key: number]: number}>({});
  const [selectedPackaging, setSelectedPackaging] = useState<number | null>(null);
  const [customText, setCustomText] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [greetingType, setGreetingType] = useState("text");
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();

  const addProduct = (productId: number) => {
    setSelectedProducts(prev => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1
    }));
  };

  const removeProduct = (productId: number) => {
    setSelectedProducts(prev => {
      const newQuantity = (prev[productId] || 0) - 1;
      if (newQuantity <= 0) {
        const { [productId]: removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [productId]: newQuantity };
    });
  };

  const getTotalPrice = () => {
    const productsTotal = Object.entries(selectedProducts).reduce((total, [productId, quantity]) => {
      const product = giftProducts.find(p => p.id === parseInt(productId));
      return total + (product ? product.price * quantity : 0);
    }, 0);
    
    const packagingPrice = selectedPackaging 
      ? packagingOptions.find(p => p.id === selectedPackaging)?.price || 0 
      : 0;
    
    return productsTotal + packagingPrice;
  };

  const getSelectedProductsCount = () => {
    return Object.values(selectedProducts).reduce((total, quantity) => total + quantity, 0);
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
              <h1 className="text-lg font-bold text-gradient">تصميم هديتك</h1>
              <p className="text-xs text-muted-foreground">خطوة {currentStep} من 4</p>
            </div>
            <div className="text-sm font-semibold text-primary">
              {getTotalPrice()} ر.س
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4">
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="gradient-mixed h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / 4) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-6">
        <Tabs value={currentStep.toString()} className="w-full">
          <TabsList className="grid w-full grid-cols-4 glass border-white/10">
            <TabsTrigger value="1" className="text-xs">المنتجات</TabsTrigger>
            <TabsTrigger value="2" className="text-xs">التغليف</TabsTrigger>
            <TabsTrigger value="3" className="text-xs">التخصيص</TabsTrigger>
            <TabsTrigger value="4" className="text-xs">البطاقة</TabsTrigger>
          </TabsList>

          {/* Step 1: Products Selection */}
          <TabsContent value="1" className="space-y-4">
            <Card className="glass border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Gift className="h-5 w-5 ml-2 text-primary" />
                  اختر المنتجات ({getSelectedProductsCount()} منتج)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {giftProducts.map((product) => (
                    <Card key={product.id} className="border-white/10 hover:shadow-glow-pink transition-all duration-300">
                      <CardContent className="p-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-24 object-cover rounded-lg mb-2"
                        />
                        <h4 className="font-semibold text-sm mb-1">{product.name}</h4>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-primary font-bold text-sm">{product.price} ر.س</span>
                          <Badge variant="secondary" className="text-xs">{product.category}</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2 space-x-reverse">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => removeProduct(product.id)}
                              disabled={!selectedProducts[product.id]}
                              className="h-6 w-6 p-0"
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="text-sm font-medium w-6 text-center">
                              {selectedProducts[product.id] || 0}
                            </span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => addProduct(product.id)}
                              className="h-6 w-6 p-0"
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Step 2: Packaging Selection */}
          <TabsContent value="2" className="space-y-4">
            <Card className="glass border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Package className="h-5 w-5 ml-2 text-primary" />
                  اختر التغليف
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={selectedPackaging?.toString()} onValueChange={(value) => setSelectedPackaging(parseInt(value))}>
                  <div className="grid grid-cols-1 gap-4">
                    {packagingOptions.map((packaging) => (
                      <Label
                        key={packaging.id}
                        className={`flex items-center space-x-4 space-x-reverse p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                          selectedPackaging === packaging.id
                            ? 'border-primary bg-primary/10 shadow-glow'
                            : 'border-white/10 hover:border-white/20'
                        }`}
                      >
                        <RadioGroupItem value={packaging.id.toString()} className="sr-only" />
                        <img
                          src={packaging.image}
                          alt={packaging.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold">{packaging.name}</h4>
                          <p className="text-sm text-muted-foreground mb-1">{packaging.description}</p>
                          <span className="text-primary font-bold">{packaging.price} ر.س</span>
                        </div>
                      </Label>
                    ))}
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Step 3: Customization */}
          <TabsContent value="3" className="space-y-4">
            <Card className="glass border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Palette className="h-5 w-5 ml-2 text-primary" />
                  التخصيص والطباعة
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="recipientName" className="text-sm font-medium">
                    اسم المستلم (للطباعة)
                  </Label>
                  <Input
                    id="recipientName"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="أدخل اسم المستلم..."
                    className="mt-1 bg-muted/50 border-white/10"
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium mb-2 block">
                    رفع صورة للطباعة (اختياري)
                  </Label>
                  <div className="border-2 border-dashed border-white/20 rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">اضغط لرفع صورة</p>
                    <p className="text-xs text-muted-foreground mt-1">PNG, JPG حتى 5MB</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Step 4: Greeting Card */}
          <TabsContent value="4" className="space-y-4">
            <Card className="glass border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <ImageIcon className="h-5 w-5 ml-2 text-primary" />
                  بطاقة التهنئة
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <RadioGroup value={greetingType} onValueChange={setGreetingType}>
                  <div className="grid grid-cols-3 gap-3">
                    <Label className={`flex flex-col items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                      greetingType === "text" ? 'border-primary bg-primary/10' : 'border-white/10'
                    }`}>
                      <RadioGroupItem value="text" className="sr-only" />
                      <Type className="h-6 w-6 mb-2" />
                      <span className="text-sm">نص</span>
                    </Label>
                    <Label className={`flex flex-col items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                      greetingType === "voice" ? 'border-primary bg-primary/10' : 'border-white/10'
                    }`}>
                      <RadioGroupItem value="voice" className="sr-only" />
                      <Mic className="h-6 w-6 mb-2" />
                      <span className="text-sm">صوت</span>
                    </Label>
                    <Label className={`flex flex-col items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                      greetingType === "video" ? 'border-primary bg-primary/10' : 'border-white/10'
                    }`}>
                      <RadioGroupItem value="video" className="sr-only" />
                      <Video className="h-6 w-6 mb-2" />
                      <span className="text-sm">فيديو</span>
                    </Label>
                  </div>
                </RadioGroup>

                {greetingType === "text" && (
                  <div>
                    <Label htmlFor="customText" className="text-sm font-medium">
                      رسالة التهنئة
                    </Label>
                    <Textarea
                      id="customText"
                      value={customText}
                      onChange={(e) => setCustomText(e.target.value)}
                      placeholder="اكتب رسالة تهنئة جميلة..."
                      className="mt-1 bg-muted/50 border-white/10 min-h-[100px]"
                    />
                  </div>
                )}

                {greetingType === "voice" && (
                  <div className="text-center p-6 border-2 border-dashed border-white/20 rounded-lg">
                    <Mic className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground mb-3">سجل رسالة صوتية</p>
                    <Button variant="outline" className="border-primary text-primary">
                      ابدأ التسجيل
                    </Button>
                  </div>
                )}

                {greetingType === "video" && (
                  <div className="text-center p-6 border-2 border-dashed border-white/20 rounded-lg">
                    <Video className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground mb-3">سجل رسالة فيديو</p>
                    <Button variant="outline" className="border-primary text-primary">
                      ابدأ التسجيل
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Navigation Buttons */}
        <div className="flex space-x-4 space-x-reverse mt-6">
          {currentStep > 1 && (
            <Button
              variant="outline"
              onClick={() => setCurrentStep(currentStep - 1)}
              className="flex-1 border-white/20 text-muted-foreground"
            >
              السابق
            </Button>
          )}
          {currentStep < 4 ? (
            <Button
              onClick={() => setCurrentStep(currentStep + 1)}
              className="flex-1 gradient-mixed text-white"
              disabled={currentStep === 1 && getSelectedProductsCount() === 0}
            >
              التالي
            </Button>
          ) : (
            <Button
              onClick={() => navigate("/my-orders")}
              className="flex-1 gradient-mixed text-white"
            >
              <ShoppingCart className="h-4 w-4 ml-2" />
              إضافة للسلة - {getTotalPrice()} ر.س
            </Button>
          )}
        </div>

        {/* Summary Card */}
        {getSelectedProductsCount() > 0 && (
          <Card className="glass border-white/10 mt-6">
            <CardHeader>
              <CardTitle className="text-sm">ملخص الهدية</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                {Object.entries(selectedProducts).map(([productId, quantity]) => {
                  const product = giftProducts.find(p => p.id === parseInt(productId));
                  if (!product) return null;
                  return (
                    <div key={productId} className="flex justify-between">
                      <span>{product.name} × {quantity}</span>
                      <span>{product.price * quantity} ر.س</span>
                    </div>
                  );
                })}
                {selectedPackaging && (
                  <div className="flex justify-between">
                    <span>{packagingOptions.find(p => p.id === selectedPackaging)?.name}</span>
                    <span>{packagingOptions.find(p => p.id === selectedPackaging)?.price} ر.س</span>
                  </div>
                )}
                <div className="border-t border-white/10 pt-2 flex justify-between font-bold text-primary">
                  <span>المجموع</span>
                  <span>{getTotalPrice()} ر.س</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}