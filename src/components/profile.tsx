import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  ArrowRight, 
  User, 
  CreditCard, 
  MapPin,
  Gift,
  Bell,
  Shield,
  LogOut,
  Edit,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  Settings
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

const userProfile = {
  name: "أحمد محمد السالم",
  email: "ahmed.salem@email.com",
  phone: "+966501234567",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ahmed",
  joinDate: "2023-06-15",
  totalOrders: 12,
  totalSpent: 2450
};

const savedCards = [
  {
    id: 1,
    type: "visa",
    lastFour: "4532",
    expiryMonth: "12",
    expiryYear: "26",
    holderName: "أحمد محمد السالم",
    isDefault: true
  },
  {
    id: 2,
    type: "mastercard",
    lastFour: "8901",
    expiryMonth: "08",
    expiryYear: "25",
    holderName: "أحمد محمد السالم",
    isDefault: false
  }
];

const savedAddresses = [
  {
    id: 1,
    title: "المنزل",
    name: "أحمد محمد السالم",
    phone: "+966501234567",
    address: "الرياض، حي النرجس، شارع الأمير محمد بن عبدالعزيز، مبنى 123، شقة 45",
    isDefault: true
  },
  {
    id: 2,
    title: "العمل",
    name: "أحمد محمد السالم",
    phone: "+966501234567",
    address: "الرياض، حي العليا، برج الفيصلية، الطابق 15، مكتب 1502",
    isDefault: false
  }
];

const giftHistory = [
  {
    id: 1,
    type: "sent",
    recipient: "فاطمة أحمد",
    gift: "باقة ورود وشوكولاتة",
    date: "2024-01-15",
    occasion: "عيد ميلاد",
    amount: 280
  },
  {
    id: 2,
    type: "received",
    sender: "مريم سالم",
    gift: "عطر فاخر",
    date: "2024-01-10",
    occasion: "عيد ميلادي",
    amount: 350
  },
  {
    id: 3,
    type: "sent",
    recipient: "خالد محمد",
    gift: "ساعة ذكية",
    date: "2024-01-05",
    occasion: "تخرج",
    amount: 450
  }
];

export default function Profile() {
  const [activeTab, setActiveTab] = useState("profile");
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showAddCard, setShowAddCard] = useState(false);
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [showCardNumber, setShowCardNumber] = useState<{[key: number]: boolean}>({});
  const [notifications, setNotifications] = useState({
    orderUpdates: true,
    promotions: false,
    reminders: true,
    newsletter: false
  });
  
  const navigate = useNavigate();

  const getCardIcon = (type: string) => {
    return type === "visa" ? "💳" : "💳";
  };

  const toggleCardVisibility = (cardId: number) => {
    setShowCardNumber(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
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
              <h1 className="text-lg font-bold text-gradient">الملف الشخصي</h1>
              <p className="text-xs text-muted-foreground">إدارة حسابك وإعداداتك</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowEditProfile(true)}
              className="text-primary"
            >
              <Edit className="h-4 w-4 ml-2" />
              تعديل
            </Button>
          </div>
        </div>
      </div>

      <div className="px-4 py-6">
        {/* Profile Header */}
        <Card className="glass border-white/10 mb-6">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4 space-x-reverse">
              <Avatar className="w-16 h-16">
                <AvatarImage src={userProfile.avatar} />
                <AvatarFallback className="text-lg">{userProfile.name[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-xl font-bold mb-1">{userProfile.name}</h2>
                <p className="text-sm text-muted-foreground mb-2">{userProfile.email}</p>
                <div className="flex items-center space-x-4 space-x-reverse text-xs text-muted-foreground">
                  <span>عضو منذ {formatDate(userProfile.joinDate)}</span>
                  <span>•</span>
                  <span>{userProfile.totalOrders} طلب</span>
                  <span>•</span>
                  <span>{userProfile.totalSpent} ر.س إجمالي</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 glass border-white/10 mb-6">
            <TabsTrigger value="profile" className="text-xs">البيانات</TabsTrigger>
            <TabsTrigger value="cards" className="text-xs">البطاقات</TabsTrigger>
            <TabsTrigger value="addresses" className="text-xs">العناوين</TabsTrigger>
            <TabsTrigger value="history" className="text-xs">السجل</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-4">
            <Card className="glass border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 ml-2 text-primary" />
                  المعلومات الشخصية
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">الاسم الكامل</Label>
                    <p className="text-sm font-medium">{userProfile.name}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">البريد الإلكتروني</Label>
                    <p className="text-sm font-medium">{userProfile.email}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">رقم الهاتف</Label>
                    <p className="text-sm font-medium">{userProfile.phone}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="h-5 w-5 ml-2 text-primary" />
                  إعدادات التنبيهات
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">تحديثات الطلبات</p>
                    <p className="text-sm text-muted-foreground">إشعارات حالة الطلب والتوصيل</p>
                  </div>
                  <Switch
                    checked={notifications.orderUpdates}
                    onCheckedChange={(checked) => 
                      setNotifications(prev => ({ ...prev, orderUpdates: checked }))
                    }
                  />
                </div>
                <Separator className="bg-white/10" />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">العروض والخصومات</p>
                    <p className="text-sm text-muted-foreground">إشعارات العروض الخاصة</p>
                  </div>
                  <Switch
                    checked={notifications.promotions}
                    onCheckedChange={(checked) => 
                      setNotifications(prev => ({ ...prev, promotions: checked }))
                    }
                  />
                </div>
                <Separator className="bg-white/10" />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">تذكير المناسبات</p>
                    <p className="text-sm text-muted-foreground">تذكيرات المناسبات المهمة</p>
                  </div>
                  <Switch
                    checked={notifications.reminders}
                    onCheckedChange={(checked) => 
                      setNotifications(prev => ({ ...prev, reminders: checked }))
                    }
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="glass border-white/10">
              <CardContent className="p-4">
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start border-white/20">
                    <Shield className="h-4 w-4 ml-2" />
                    الأمان والخصوصية
                  </Button>
                  <Button variant="outline" className="w-full justify-start border-white/20">
                    <Settings className="h-4 w-4 ml-2" />
                    إعدادات التطبيق
                  </Button>
                  <Button variant="outline" className="w-full justify-start border-red-400/20 text-red-400">
                    <LogOut className="h-4 w-4 ml-2" />
                    تسجيل الخروج
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Cards Tab */}
          <TabsContent value="cards" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">بطاقات الدفع المحفوظة</h3>
              <Dialog open={showAddCard} onOpenChange={setShowAddCard}>
                <DialogTrigger asChild>
                  <Button size="sm" className="gradient-purple text-white">
                    <Plus className="h-4 w-4 ml-2" />
                    إضافة بطاقة
                  </Button>
                </DialogTrigger>
                <DialogContent className="glass-dark border-white/10">
                  <DialogHeader>
                    <DialogTitle className="text-gradient">إضافة بطاقة دفع جديدة</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="cardNumber" className="text-sm font-medium">رقم البطاقة</Label>
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        className="mt-1 bg-muted/50 border-white/10"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiry" className="text-sm font-medium">تاريخ الانتهاء</Label>
                        <Input
                          id="expiry"
                          placeholder="MM/YY"
                          className="mt-1 bg-muted/50 border-white/10"
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvv" className="text-sm font-medium">CVV</Label>
                        <Input
                          id="cvv"
                          placeholder="123"
                          className="mt-1 bg-muted/50 border-white/10"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="holderName" className="text-sm font-medium">اسم حامل البطاقة</Label>
                      <Input
                        id="holderName"
                        placeholder="الاسم كما يظهر على البطاقة"
                        className="mt-1 bg-muted/50 border-white/10"
                      />
                    </div>
                    <Button className="w-full gradient-mixed text-white">
                      <CreditCard className="h-4 w-4 ml-2" />
                      حفظ البطاقة
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-3">
              {savedCards.map((card) => (
                <Card key={card.id} className="glass border-white/10">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3 space-x-reverse">
                        <div className="text-2xl">{getCardIcon(card.type)}</div>
                        <div>
                          <div className="flex items-center space-x-2 space-x-reverse">
                            <p className="font-medium">
                              **** **** **** {showCardNumber[card.id] ? "4532" : card.lastFour}
                            </p>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => toggleCardVisibility(card.id)}
                              className="h-6 w-6 p-0"
                            >
                              {showCardNumber[card.id] ? 
                                <EyeOff className="h-3 w-3" /> : 
                                <Eye className="h-3 w-3" />
                              }
                            </Button>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {card.holderName} • {card.expiryMonth}/{card.expiryYear}
                          </p>
                          {card.isDefault && (
                            <Badge variant="secondary" className="text-xs mt-1">افتراضية</Badge>
                          )}
                        </div>
                      </div>
                      <div className="flex space-x-2 space-x-reverse">
                        <Button size="sm" variant="outline" className="text-xs">
                          <Edit className="h-3 w-3 ml-1" />
                          تعديل
                        </Button>
                        <Button size="sm" variant="outline" className="text-xs text-red-400 border-red-400/20">
                          <Trash2 className="h-3 w-3 ml-1" />
                          حذف
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Addresses Tab */}
          <TabsContent value="addresses" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">العناوين المحفوظة</h3>
              <Dialog open={showAddAddress} onOpenChange={setShowAddAddress}>
                <DialogTrigger asChild>
                  <Button size="sm" className="gradient-purple text-white">
                    <Plus className="h-4 w-4 ml-2" />
                    إضافة عنوان
                  </Button>
                </DialogTrigger>
                <DialogContent className="glass-dark border-white/10">
                  <DialogHeader>
                    <DialogTitle className="text-gradient">إضافة عنوان جديد</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="addressTitle" className="text-sm font-medium">عنوان العنوان</Label>
                      <Input
                        id="addressTitle"
                        placeholder="مثال: المنزل، العمل"
                        className="mt-1 bg-muted/50 border-white/10"
                      />
                    </div>
                    <div>
                      <Label htmlFor="recipientName" className="text-sm font-medium">اسم المستلم</Label>
                      <Input
                        id="recipientName"
                        placeholder="الاسم الكامل"
                        className="mt-1 bg-muted/50 border-white/10"
                      />
                    </div>
                    <div>
                      <Label htmlFor="recipientPhone" className="text-sm font-medium">رقم الهاتف</Label>
                      <Input
                        id="recipientPhone"
                        placeholder="+966501234567"
                        className="mt-1 bg-muted/50 border-white/10"
                      />
                    </div>
                    <div>
                      <Label htmlFor="fullAddress" className="text-sm font-medium">العنوان الكامل</Label>
                      <Input
                        id="fullAddress"
                        placeholder="المدينة، الحي، الشارع، رقم المبنى"
                        className="mt-1 bg-muted/50 border-white/10"
                      />
                    </div>
                    <Button className="w-full gradient-mixed text-white">
                      <MapPin className="h-4 w-4 ml-2" />
                      حفظ العنوان
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-3">
              {savedAddresses.map((address) => (
                <Card key={address.id} className="glass border-white/10">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 space-x-reverse">
                        <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <div className="flex items-center space-x-2 space-x-reverse mb-1">
                            <h4 className="font-semibold">{address.title}</h4>
                            {address.isDefault && (
                              <Badge variant="secondary" className="text-xs">افتراضي</Badge>
                            )}
                          </div>
                          <p className="text-sm font-medium mb-1">{address.name}</p>
                          <p className="text-sm text-muted-foreground mb-1">{address.phone}</p>
                          <p className="text-sm text-muted-foreground">{address.address}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2 space-x-reverse">
                        <Button size="sm" variant="outline" className="text-xs">
                          <Edit className="h-3 w-3 ml-1" />
                          تعديل
                        </Button>
                        <Button size="sm" variant="outline" className="text-xs text-red-400 border-red-400/20">
                          <Trash2 className="h-3 w-3 ml-1" />
                          حذف
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-4">
            <h3 className="text-lg font-semibold">سجل الهدايا</h3>
            
            <div className="space-y-3">
              {giftHistory.map((item) => (
                <Card key={item.id} className="glass border-white/10">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3 space-x-reverse">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          item.type === "sent" ? "gradient-purple" : "gradient-pink"
                        }`}>
                          <Gift className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2 space-x-reverse mb-1">
                            <h4 className="font-semibold">{item.gift}</h4>
                            <Badge 
                              variant="secondary" 
                              className={`text-xs ${
                                item.type === "sent" ? "bg-purple-500/20 text-purple-400" : "bg-pink-500/20 text-pink-400"
                              }`}
                            >
                              {item.type === "sent" ? "مُرسَلة" : "مُستقبَلة"}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {item.type === "sent" ? `إلى: ${item.recipient}` : `من: ${item.sender}`}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {item.occasion} • {formatDate(item.date)}
                          </p>
                        </div>
                      </div>
                      <div className="text-left">
                        <p className="font-bold text-primary">{item.amount} ر.س</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}