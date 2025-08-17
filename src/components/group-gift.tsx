import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  ArrowRight, 
  Users, 
  Share2, 
  Copy, 
  Plus,
  DollarSign,
  Calendar,
  Gift,
  Check,
  Clock,
  User
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";

const activeGroupGifts = [
  {
    id: 1,
    title: "هدية تخرج سارة",
    description: "هدية جماعية لتخرج سارة من الجامعة",
    targetAmount: 500,
    currentAmount: 320,
    contributors: [
      { id: 1, name: "أحمد محمد", amount: 100, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ahmed" },
      { id: 2, name: "فاطمة علي", amount: 80, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=fatima" },
      { id: 3, name: "محمد سالم", amount: 60, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mohammed" },
      { id: 4, name: "نورا أحمد", amount: 80, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=nora" }
    ],
    deadline: "2024-02-20",
    daysLeft: 8,
    status: "active",
    shareLink: "https://hediati.app/group/abc123"
  },
  {
    id: 2,
    title: "هدية عيد ميلاد الأم",
    description: "هدية مميزة لعيد ميلاد أمي الغالية",
    targetAmount: 800,
    currentAmount: 650,
    contributors: [
      { id: 1, name: "خالد", amount: 200, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=khalid" },
      { id: 2, name: "مريم", amount: 150, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mariam" },
      { id: 3, name: "عبدالله", amount: 180, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=abdullah" },
      { id: 4, name: "هند", amount: 120, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=hind" }
    ],
    deadline: "2024-02-15",
    daysLeft: 3,
    status: "active",
    shareLink: "https://hediati.app/group/def456"
  }
];

const completedGroupGifts = [
  {
    id: 3,
    title: "هدية زواج أحمد وفاطمة",
    description: "هدية زواج للعروسين الجميلين",
    targetAmount: 1000,
    currentAmount: 1000,
    contributors: 8,
    completedDate: "2024-01-15",
    status: "completed"
  }
];

export default function GroupGift() {
  const [activeTab, setActiveTab] = useState("my-gifts");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newGift, setNewGift] = useState({
    title: "",
    description: "",
    targetAmount: "",
    deadline: ""
  });
  const navigate = useNavigate();
  const { toast } = useToast();

  const copyShareLink = (link: string) => {
    navigator.clipboard.writeText(link);
    toast({
      title: "تم النسخ!",
      description: "تم نسخ رابط المشاركة بنجاح",
    });
  };

  const createGroupGift = () => {
    // Simulate creating a group gift
    toast({
      title: "تم إنشاء الهدية الجماعية!",
      description: "يمكنك الآن مشاركة الرابط مع الأصدقاء",
    });
    setShowCreateForm(false);
    setNewGift({ title: "", description: "", targetAmount: "", deadline: "" });
  };

  if (showCreateForm) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="glass-dark sticky top-0 z-40 border-b border-white/10">
          <div className="px-4 py-4">
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowCreateForm(false)}
                className="text-muted-foreground"
              >
                <ArrowRight className="h-4 w-4 ml-2" />
                العودة
              </Button>
              <div className="text-center">
                <h1 className="text-lg font-bold text-gradient">إنشاء هدية جماعية</h1>
                <p className="text-xs text-muted-foreground">اجمع الأصدقاء لهدية مميزة</p>
              </div>
              <div></div>
            </div>
          </div>
        </div>

        <div className="px-4 py-6">
          <Card className="glass border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Gift className="h-5 w-5 ml-2 text-primary" />
                تفاصيل الهدية الجماعية
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="title" className="text-sm font-medium">
                  عنوان الهدية *
                </Label>
                <Input
                  id="title"
                  value={newGift.title}
                  onChange={(e) => setNewGift(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="مثال: هدية تخرج سارة"
                  className="mt-1 bg-muted/50 border-white/10"
                />
              </div>

              <div>
                <Label htmlFor="description" className="text-sm font-medium">
                  وصف الهدية
                </Label>
                <Textarea
                  id="description"
                  value={newGift.description}
                  onChange={(e) => setNewGift(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="اكتب وصفاً مختصراً للهدية والمناسبة..."
                  className="mt-1 bg-muted/50 border-white/10"
                />
              </div>

              <div>
                <Label htmlFor="targetAmount" className="text-sm font-medium">
                  المبلغ المطلوب (ر.س) *
                </Label>
                <Input
                  id="targetAmount"
                  type="number"
                  value={newGift.targetAmount}
                  onChange={(e) => setNewGift(prev => ({ ...prev, targetAmount: e.target.value }))}
                  placeholder="500"
                  className="mt-1 bg-muted/50 border-white/10"
                />
              </div>

              <div>
                <Label htmlFor="deadline" className="text-sm font-medium">
                  تاريخ انتهاء التجميع *
                </Label>
                <Input
                  id="deadline"
                  type="date"
                  value={newGift.deadline}
                  onChange={(e) => setNewGift(prev => ({ ...prev, deadline: e.target.value }))}
                  className="mt-1 bg-muted/50 border-white/10"
                />
              </div>

              <div className="pt-4">
                <Button
                  onClick={createGroupGift}
                  disabled={!newGift.title || !newGift.targetAmount || !newGift.deadline}
                  className="w-full gradient-mixed text-white"
                >
                  <Users className="h-4 w-4 ml-2" />
                  إنشاء الهدية الجماعية
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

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
              <h1 className="text-lg font-bold text-gradient">الهدايا الجماعية</h1>
              <p className="text-xs text-muted-foreground">اجمع الأصدقاء لهدايا مميزة</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowCreateForm(true)}
              className="text-primary"
            >
              <Plus className="h-4 w-4 ml-2" />
              إنشاء
            </Button>
          </div>
        </div>
      </div>

      <div className="px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 glass border-white/10">
            <TabsTrigger value="my-gifts">هداياي الجماعية</TabsTrigger>
            <TabsTrigger value="joined">شاركت فيها</TabsTrigger>
          </TabsList>

          <TabsContent value="my-gifts" className="space-y-4">
            {/* Active Group Gifts */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center">
                <Clock className="h-5 w-5 ml-2 text-primary" />
                الهدايا النشطة ({activeGroupGifts.length})
              </h3>
              
              {activeGroupGifts.map((gift) => (
                <Card key={gift.id} className="glass border-white/10 hover:shadow-glow transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{gift.title}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{gift.description}</p>
                          <div className="flex items-center space-x-4 space-x-reverse text-xs text-muted-foreground">
                            <div className="flex items-center space-x-1 space-x-reverse">
                              <Calendar className="h-3 w-3" />
                              <span>باقي {gift.daysLeft} أيام</span>
                            </div>
                            <div className="flex items-center space-x-1 space-x-reverse">
                              <Users className="h-3 w-3" />
                              <span>{gift.contributors.length} مشارك</span>
                            </div>
                          </div>
                        </div>
                        <Badge className="gradient-purple text-white">
                          {Math.round((gift.currentAmount / gift.targetAmount) * 100)}%
                        </Badge>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>المبلغ المجمع</span>
                          <span className="font-semibold">{gift.currentAmount} / {gift.targetAmount} ر.س</span>
                        </div>
                        <Progress 
                          value={(gift.currentAmount / gift.targetAmount) * 100} 
                          className="h-2"
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex -space-x-2 space-x-reverse">
                          {gift.contributors.slice(0, 4).map((contributor) => (
                            <Avatar key={contributor.id} className="w-8 h-8 border-2 border-background">
                              <AvatarImage src={contributor.avatar} />
                              <AvatarFallback>{contributor.name[0]}</AvatarFallback>
                            </Avatar>
                          ))}
                          {gift.contributors.length > 4 && (
                            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-medium border-2 border-background">
                              +{gift.contributors.length - 4}
                            </div>
                          )}
                        </div>
                        <div className="flex space-x-2 space-x-reverse">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => copyShareLink(gift.shareLink)}
                            className="text-xs"
                          >
                            <Share2 className="h-3 w-3 ml-1" />
                            مشاركة
                          </Button>
                          <Button size="sm" className="gradient-mixed text-white text-xs">
                            التفاصيل
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Completed Group Gifts */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center">
                <Check className="h-5 w-5 ml-2 text-green-400" />
                الهدايا المكتملة ({completedGroupGifts.length})
              </h3>
              
              {completedGroupGifts.map((gift) => (
                <Card key={gift.id} className="glass border-white/10 opacity-75">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">{gift.title}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{gift.description}</p>
                        <div className="flex items-center space-x-4 space-x-reverse text-xs text-muted-foreground">
                          <span>اكتملت في {gift.completedDate}</span>
                          <span>{gift.contributors} مشارك</span>
                          <span>{gift.currentAmount} ر.س</span>
                        </div>
                      </div>
                      <Badge variant="secondary" className="bg-green-400/20 text-green-400">
                        مكتملة
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="joined" className="space-y-4">
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">لم تشارك في أي هدية جماعية بعد</h3>
              <p className="text-muted-foreground mb-4">عندما تشارك في هدايا الأصدقاء ستظهر هنا</p>
              <Button 
                variant="outline" 
                className="border-primary text-primary"
                onClick={() => setShowCreateForm(true)}
              >
                إنشاء هدية جماعية
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        {/* Create New Group Gift Button */}
        {activeTab === "my-gifts" && (
          <Button
            onClick={() => setShowCreateForm(true)}
            className="w-full mt-6 gradient-mixed text-white"
          >
            <Plus className="h-4 w-4 ml-2" />
            إنشاء هدية جماعية جديدة
          </Button>
        )}
      </div>
    </div>
  );
}