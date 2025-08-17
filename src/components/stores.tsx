import { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Star, Clock, Truck, Phone, Globe, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useSearch } from '@/hooks/use-search';
import { useFilter, giftFilterGroups } from '@/hooks/use-filter';
import { useSort, storeSortOptions } from '@/hooks/use-sort';
import { database } from '@/lib/database';
import { Store } from '@/types/database';

export default function Stores() {
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [deliveryRadius, setDeliveryRadius] = useState([50]);
  const [fastDeliveryOnly, setFastDeliveryOnly] = useState(false);
  const [freeDeliveryOnly, setFreeDeliveryOnly] = useState(false);

  const { query, setQuery, search } = useSearch({
    autoSearch: true,
    debounceMs: 300
  });

  const { sortedData: sortedStores, currentSort, setSortBy } = useSort({
    data: stores,
    sortOptions: storeSortOptions,
    defaultSort: 'rating'
  });

  // Load stores
  useEffect(() => {
    const loadStores = async () => {
      try {
        setLoading(true);
        const storesData = await database.getStores();
        
        // Add mock stores for demo
        const mockStores: Store[] = [
          {
            id: 'store-1',
            name: 'زهور الحب',
            description: 'متجر متخصص في الورود والهدايا الرومانسية مع أجمل التشكيلات',
            logo: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=200&q=80',
            coverImage: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=800&q=80',
            ownerId: 'owner-1',
            category: 'ورود',
            location: {
              address: 'الرياض، حي النرجس، شارع الأمير محمد بن عبدالعزيز',
              city: 'الرياض',
              coordinates: { lat: 24.7136, lng: 46.6753 }
            },
            contact: {
              phone: '+966501234567',
              email: 'info@flowers-love.com',
              website: 'https://flowers-love.com'
            },
            settings: {
              isActive: true,
              deliveryRadius: 30,
              minimumOrder: 50,
              deliveryFee: 15,
              estimatedDeliveryTime: '2 ساعة'
            },
            rating: {
              average: 4.8,
              count: 245
            },
            createdAt: new Date(),
            updatedAt: new Date()
          },
          {
            id: 'store-2',
            name: 'شوكولاتة الملوك',
            description: 'أفخر أنواع الشوكولاتة البلجيكية والسويسرية المستوردة',
            logo: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=200&q=80',
            coverImage: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=800&q=80',
            ownerId: 'owner-2',
            category: 'شوكولاتة',
            location: {
              address: 'جدة، حي الزهراء، طريق الأمير سلطان',
              city: 'جدة',
              coordinates: { lat: 21.5433, lng: 39.1728 }
            },
            contact: {
              phone: '+966502345678',
              email: 'info@royal-chocolate.com'
            },
            settings: {
              isActive: true,
              deliveryRadius: 25,
              minimumOrder: 100,
              deliveryFee: 0,
              estimatedDeliveryTime: '3 ساعات'
            },
            rating: {
              average: 4.9,
              count: 189
            },
            createdAt: new Date(),
            updatedAt: new Date()
          },
          {
            id: 'store-3',
            name: 'مجوهرات الأناقة',
            description: 'مجوهرات فاخرة وإكسسوارات نسائية بأحدث التصاميم العالمية',
            logo: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=200&q=80',
            coverImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
            ownerId: 'owner-3',
            category: 'مجوهرات',
            location: {
              address: 'الدمام، حي الفيصلية، شارع الملك فهد',
              city: 'الدمام',
              coordinates: { lat: 26.4207, lng: 50.0888 }
            },
            contact: {
              phone: '+966503456789',
              email: 'info@elegance-jewelry.com',
              website: 'https://elegance-jewelry.com'
            },
            settings: {
              isActive: true,
              deliveryRadius: 40,
              minimumOrder: 200,
              deliveryFee: 25,
              estimatedDeliveryTime: '4 ساعات'
            },
            rating: {
              average: 4.7,
              count: 156
            },
            createdAt: new Date(),
            updatedAt: new Date()
          },
          {
            id: 'store-4',
            name: 'عطور الشرق',
            description: 'عطور شرقية وغربية أصلية من أفضل البراندات العالمية',
            logo: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=200&q=80',
            coverImage: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80',
            ownerId: 'owner-4',
            category: 'عطور',
            location: {
              address: 'مكة المكرمة، حي العزيزية، شارع إبراهيم الخليل',
              city: 'مكة',
              coordinates: { lat: 21.3891, lng: 39.8579 }
            },
            contact: {
              phone: '+966504567890',
              email: 'info@oriental-perfumes.com'
            },
            settings: {
              isActive: true,
              deliveryRadius: 35,
              minimumOrder: 150,
              deliveryFee: 20,
              estimatedDeliveryTime: '2.5 ساعة'
            },
            rating: {
              average: 4.6,
              count: 203
            },
            createdAt: new Date(),
            updatedAt: new Date()
          }
        ];

        setStores([...storesData, ...mockStores]);
      } catch (error) {
        console.error('Error loading stores:', error);
      } finally {
        setLoading(false);
      }
    };

    loadStores();
  }, []);

  const categories = [
    { value: 'all', label: 'جميع الفئات' },
    { value: 'ورود', label: 'ورود' },
    { value: 'شوكولاتة', label: 'شوكولاتة' },
    { value: 'مجوهرات', label: 'مجوهرات' },
    { value: 'عطور', label: 'عطور' },
    { value: 'إلكترونيات', label: 'إلكترونيات' },
    { value: 'ألعاب', label: 'ألعاب' },
    { value: 'كتب', label: 'كتب' }
  ];

  const filteredStores = sortedStores.filter(store => {
    if (selectedCategory !== 'all' && store.category !== selectedCategory) return false;
    if (fastDeliveryOnly && !store.settings.estimatedDeliveryTime.includes('ساعة')) return false;
    if (freeDeliveryOnly && store.settings.deliveryFee > 0) return false;
    if (store.settings.deliveryRadius < deliveryRadius[0]) return false;
    if (query && !store.name.toLowerCase().includes(query.toLowerCase()) && 
        !store.description.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">جاري تحميل المتاجر...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 glass-dark border-b border-white/10">
        <div className="container mx-auto p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gradient">المتاجر والمحلات</h1>
              <p className="text-muted-foreground">اكتشف أفضل المتاجر في منطقتك</p>
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              {filteredStores.length} متجر
            </Badge>
          </div>

          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث عن المتاجر..."
              className="pr-10 bg-muted/50 border-white/10"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-40 bg-muted/50 border-white/10">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={currentSort} onValueChange={setSortBy}>
              <SelectTrigger className="w-40 bg-muted/50 border-white/10">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {storeSortOptions.map((option) => (
                  <SelectItem key={option.key} value={option.key}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button variant="outline" size="sm" className="border-white/10">
              <Filter className="h-4 w-4 ml-1" />
              فلاتر متقدمة
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-4">
        {/* Quick Filters */}
        <Card className="glass border-white/10 mb-6">
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>نطاق التوصيل (كم)</Label>
                <Slider
                  value={deliveryRadius}
                  onValueChange={setDeliveryRadius}
                  max={100}
                  min={10}
                  step={5}
                  className="w-full"
                />
                <div className="text-sm text-muted-foreground text-center">
                  {deliveryRadius[0]} كم
                </div>
              </div>

              <div className="flex items-center space-x-2 space-x-reverse">
                <Switch
                  id="fast-delivery"
                  checked={fastDeliveryOnly}
                  onCheckedChange={setFastDeliveryOnly}
                />
                <Label htmlFor="fast-delivery">توصيل سريع فقط</Label>
              </div>

              <div className="flex items-center space-x-2 space-x-reverse">
                <Switch
                  id="free-delivery"
                  checked={freeDeliveryOnly}
                  onCheckedChange={setFreeDeliveryOnly}
                />
                <Label htmlFor="free-delivery">توصيل مجاني فقط</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stores Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStores.map((store) => (
            <Card key={store.id} className="glass border-white/10 hover:border-primary/50 transition-all duration-300 group">
              <div className="relative">
                <img
                  src={store.coverImage}
                  alt={store.name}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="absolute top-3 right-3">
                  <Badge className={store.settings.isActive ? 'bg-green-500' : 'bg-red-500'}>
                    {store.settings.isActive ? 'مفتوح' : 'مغلق'}
                  </Badge>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-3 left-3 bg-black/20 hover:bg-black/40 text-white"
                >
                  <Heart className="h-4 w-4" />
                </Button>
              </div>

              <CardContent className="p-4">
                <div className="flex items-start space-x-3 space-x-reverse mb-3">
                  <img
                    src={store.logo}
                    alt={store.name}
                    className="w-12 h-12 rounded-lg object-cover border-2 border-white/10"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">
                      {store.name}
                    </h3>
                    <div className="flex items-center space-x-1 space-x-reverse mb-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{store.rating.average}</span>
                      <span className="text-xs text-muted-foreground">
                        ({store.rating.count} تقييم)
                      </span>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {store.category}
                    </Badge>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {store.description}
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 space-x-reverse text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{store.location.city}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 space-x-reverse text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      توصيل خلال {store.settings.estimatedDeliveryTime}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2 space-x-reverse text-sm">
                    <Truck className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      {store.settings.deliveryFee === 0 
                        ? 'توصيل مجاني' 
                        : `رسوم التوصيل ${store.settings.deliveryFee} ر.س`
                      }
                    </span>
                  </div>
                </div>

                <Separator className="mb-4" />

                <div className="flex space-x-2 space-x-reverse">
                  <Button className="flex-1 gradient-mixed text-white">
                    تصفح المتجر
                  </Button>
                  <Button variant="outline" size="sm" className="border-white/10">
                    <Phone className="h-4 w-4" />
                  </Button>
                  {store.contact.website && (
                    <Button variant="outline" size="sm" className="border-white/10">
                      <Globe className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredStores.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">لا توجد متاجر</h3>
            <p className="text-muted-foreground">
              لم نجد متاجر تطابق معايير البحث الخاصة بك
            </p>
          </div>
        )}
      </div>
    </div>
  );
}