import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  ArrowRight, 
  Calendar, 
  Plus, 
  Bell,
  Gift,
  Cake,
  Heart,
  GraduationCap,
  Baby,
  Users,
  Edit,
  Trash2,
  Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/use-toast";

const eventTypes = [
  { id: "birthday", name: "عيد ميلاد", icon: Cake, color: "gradient-pink" },
  { id: "anniversary", name: "ذكرى زواج", icon: Heart, color: "gradient-purple" },
  { id: "graduation", name: "تخرج", icon: GraduationCap, color: "gradient-yellow" },
  { id: "newborn", name: "مولود جديد", icon: Baby, color: "gradient-mixed" },
  { id: "wedding", name: "زواج", icon: Users, color: "gradient-pink" },
  { id: "other", name: "أخرى", icon: Gift, color: "gradient-purple" }
];

const upcomingEvents = [
  {
    id: 1,
    title: "عيد ميلاد أحمد",
    date: "2024-02-15",
    type: "birthday",
    person: "أحمد محمد",
    daysLeft: 3,
    reminderEnabled: true,
    reminderDays: 7,
    notes: "يحب الكتب والتكنولوجيا",
    giftSuggestions: ["ساعة ذكية", "كتاب", "عطر فاخر"]
  },
  {
    id: 2,
    title: "ذكرى زواج الوالدين",
    date: "2024-02-20",
    type: "anniversary",
    person: "الوالدين",
    daysLeft: 8,
    reminderEnabled: true,
    reminderDays: 3,
    notes: "الذكرى الـ 25 للزواج",
    giftSuggestions: ["باقة ورود", "عشاء رومانسي", "رحلة قصيرة"]
  },
  {
    id: 3,
    title: "تخرج سارة",
    date: "2024-02-25",
    type: "graduation",
    person: "سارة أحمد",
    daysLeft: 13,
    reminderEnabled: false,
    reminderDays: 5,
    notes: "تخرج من كلية الطب",
    giftSuggestions: ["مجوهرات", "باقة ورود", "هدية تذكارية"]
  },
  {
    id: 4,
    title: "عيد ميلاد الأم",
    date: "2024-03-10",
    type: "birthday",
    person: "الأم",
    daysLeft: 28,
    reminderEnabled: true,
    reminderDays: 14,
    notes: "تحب الورود والحلويات",
    giftSuggestions: ["باقة ورود", "شوكولاتة فاخرة", "عطر"]
  }
];

const pastEvents = [
  {
    id: 5,
    title: "عيد ميلاد فاطمة",
    date: "2024-01-10",
    type: "birthday",
    person: "فاطمة علي",
    giftGiven: "باقة ورود وشوكولاتة"
  },
  {
    id: 6,
    title: "زواج خالد ومريم",
    date: "2024-01-05",
    type: "wedding",
    person: "خالد ومريم",
    giftGiven: "مجموعة أدوات منزلية"
  }
];

export default function MyEvents() {
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [activeTab, setActiveTab] = useState("upcoming");
  const [newEvent, setNewEvent] = useState({
    title: "",
    date: "",
    type: "birthday",
    person: "",
    notes: "",
    reminderEnabled: true,
    reminderDays: "7"
  });
  const navigate = useNavigate();
  const { toast } = useToast();

  const addEvent = () => {
    toast({
      title: "تم إضافة المناسبة!",
      description: "سيتم تذكيرك قبل الموعد المحدد",
    });
    setShowAddDialog(false);
    setNewEvent({
      title: "",
      date: "",
      type: "birthday",
      person: "",
      notes: "",
      reminderEnabled: true,
      reminderDays: "7"
    });
  };

  const getEventIcon = (type: string) => {
    const eventType = eventTypes.find(t => t.id === type);
    return eventType ? eventType.icon : Gift;
  };

  const getEventColor = (type: string) => {
    const eventType = eventTypes.find(t => t.id === type);
    return eventType ? eventType.color : "gradient-purple";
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
              <h1 className="text-lg font-bold text-gradient">مناسباتي</h1>
              <p className="text-xs text-muted-foreground">تقويم المناسبات والتذكيرات</p>
            </div>
            <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="text-primary">
                  <Plus className="h-4 w-4 ml-2" />
                  إضافة
                </Button>
              </DialogTrigger>
              <DialogContent className="glass-dark border-white/10">
                <DialogHeader>
                  <DialogTitle className="text-gradient">إضافة مناسبة جديدة</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title" className="text-sm font-medium">
                      عنوان المناسبة *
                    </Label>
                    <Input
                      id="title"
                      value={newEvent.title}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="مثال: عيد ميلاد أحمد"
                      className="mt-1 bg-muted/50 border-white/10"
                    />
                  </div>

                  <div>
                    <Label htmlFor="person" className="text-sm font-medium">
                      اسم الشخص
                    </Label>
                    <Input
                      id="person"
                      value={newEvent.person}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, person: e.target.value }))}
                      placeholder="اسم الشخص"
                      className="mt-1 bg-muted/50 border-white/10"
                    />
                  </div>

                  <div>
                    <Label htmlFor="type" className="text-sm font-medium">
                      نوع المناسبة
                    </Label>
                    <Select value={newEvent.type} onValueChange={(value) => setNewEvent(prev => ({ ...prev, type: value }))}>
                      <SelectTrigger className="mt-1 bg-muted/50 border-white/10">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {eventTypes.map(type => (
                          <SelectItem key={type.id} value={type.id}>{type.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="date" className="text-sm font-medium">
                      تاريخ المناسبة *
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={newEvent.date}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, date: e.target.value }))}
                      className="mt-1 bg-muted/50 border-white/10"
                    />
                  </div>

                  <div>
                    <Label htmlFor="notes" className="text-sm font-medium">
                      ملاحظات
                    </Label>
                    <Textarea
                      id="notes"
                      value={newEvent.notes}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, notes: e.target.value }))}
                      placeholder="ملاحظات حول المناسبة أو تفضيلات الشخص..."
                      className="mt-1 bg-muted/50 border-white/10"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="reminder" className="text-sm font-medium">
                      تفعيل التذكير
                    </Label>
                    <Switch
                      id="reminder"
                      checked={newEvent.reminderEnabled}
                      onCheckedChange={(checked) => setNewEvent(prev => ({ ...prev, reminderEnabled: checked }))}
                    />
                  </div>

                  {newEvent.reminderEnabled && (
                    <div>
                      <Label htmlFor="reminderDays" className="text-sm font-medium">
                        التذكير قبل (أيام)
                      </Label>
                      <Select value={newEvent.reminderDays} onValueChange={(value) => setNewEvent(prev => ({ ...prev, reminderDays: value }))}>
                        <SelectTrigger className="mt-1 bg-muted/50 border-white/10">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">يوم واحد</SelectItem>
                          <SelectItem value="3">3 أيام</SelectItem>
                          <SelectItem value="7">أسبوع</SelectItem>
                          <SelectItem value="14">أسبوعين</SelectItem>
                          <SelectItem value="30">شهر</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  <Button
                    onClick={addEvent}
                    disabled={!newEvent.title || !newEvent.date}
                    className="w-full gradient-mixed text-white"
                  >
                    <Calendar className="h-4 w-4 ml-2" />
                    إضافة المناسبة
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      <div className="px-4 py-6">
        {/* Tabs */}
        <div className="flex space-x-2 space-x-reverse mb-6">
          <Button
            variant={activeTab === "upcoming" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("upcoming")}
            className={activeTab === "upcoming" ? "gradient-purple text-white" : "border-white/20 text-muted-foreground"}
          >
            المناسبات القادمة ({upcomingEvents.length})
          </Button>
          <Button
            variant={activeTab === "past" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTab("past")}
            className={activeTab === "past" ? "gradient-purple text-white" : "border-white/20 text-muted-foreground"}
          >
            المناسبات السابقة ({pastEvents.length})
          </Button>
        </div>

        {/* Upcoming Events */}
        {activeTab === "upcoming" && (
          <div className="space-y-4">
            {upcomingEvents.map((event) => {
              const Icon = getEventIcon(event.type);
              const colorClass = getEventColor(event.type);
              
              return (
                <Card key={event.id} className="glass border-white/10 hover:shadow-glow transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="flex space-x-4 space-x-reverse">
                      <div className={`w-12 h-12 rounded-xl ${colorClass} flex items-center justify-center flex-shrink-0`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold">{event.title}</h3>
                            <p className="text-sm text-muted-foreground">{event.person}</p>
                          </div>
                          <div className="flex items-center space-x-2 space-x-reverse">
                            <Badge 
                              className={`${
                                event.daysLeft <= 3 ? "bg-red-500/20 text-red-400" :
                                event.daysLeft <= 7 ? "bg-yellow-500/20 text-yellow-400" :
                                "bg-green-500/20 text-green-400"
                              }`}
                            >
                              {event.daysLeft} أيام
                            </Badge>
                            {event.reminderEnabled && (
                              <Bell className="h-4 w-4 text-primary" />
                            )}
                          </div>
                        </div>
                        
                        <div className="text-sm text-muted-foreground mb-2">
                          <div className="flex items-center space-x-2 space-x-reverse">
                            <Calendar className="h-3 w-3" />
                            <span>{formatDate(event.date)}</span>
                          </div>
                        </div>

                        {event.notes && (
                          <p className="text-sm text-muted-foreground mb-3">{event.notes}</p>
                        )}

                        <div className="flex flex-wrap gap-1 mb-3">
                          {event.giftSuggestions.slice(0, 3).map((suggestion) => (
                            <Badge key={suggestion} variant="secondary" className="text-xs">
                              {suggestion}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center justify-between">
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
                          <Button 
                            size="sm" 
                            className="gradient-mixed text-white text-xs"
                            onClick={() => navigate("/gift-assistant")}
                          >
                            <Gift className="h-3 w-3 ml-1" />
                            اختر هدية
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Past Events */}
        {activeTab === "past" && (
          <div className="space-y-4">
            {pastEvents.map((event) => {
              const Icon = getEventIcon(event.type);
              const colorClass = getEventColor(event.type);
              
              return (
                <Card key={event.id} className="glass border-white/10 opacity-75">
                  <CardContent className="p-4">
                    <div className="flex space-x-4 space-x-reverse">
                      <div className={`w-12 h-12 rounded-xl ${colorClass} flex items-center justify-center flex-shrink-0 opacity-60`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold">{event.title}</h3>
                            <p className="text-sm text-muted-foreground">{event.person}</p>
                          </div>
                          <Badge variant="secondary" className="bg-gray-500/20 text-gray-400">
                            مكتملة
                          </Badge>
                        </div>
                        
                        <div className="text-sm text-muted-foreground mb-2">
                          <div className="flex items-center space-x-2 space-x-reverse">
                            <Calendar className="h-3 w-3" />
                            <span>{formatDate(event.date)}</span>
                          </div>
                        </div>

                        {event.giftGiven && (
                          <div className="text-sm">
                            <span className="text-muted-foreground">الهدية المقدمة: </span>
                            <span className="text-primary">{event.giftGiven}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {((activeTab === "upcoming" && upcomingEvents.length === 0) || 
          (activeTab === "past" && pastEvents.length === 0)) && (
          <div className="text-center py-12">
            <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              {activeTab === "upcoming" ? "لا توجد مناسبات قادمة" : "لا توجد مناسبات سابقة"}
            </h3>
            <p className="text-muted-foreground mb-4">
              {activeTab === "upcoming" 
                ? "أضف مناسباتك المهمة لتتلقى تذكيرات في الوقت المناسب"
                : "المناسبات التي مرت ستظهر هنا"
              }
            </p>
            {activeTab === "upcoming" && (
              <Button 
                variant="outline" 
                className="border-primary text-primary"
                onClick={() => setShowAddDialog(true)}
              >
                <Plus className="h-4 w-4 ml-2" />
                إضافة مناسبة
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}