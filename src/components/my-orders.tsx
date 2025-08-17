import { useState, useEffect } from 'react';
import { Package, Truck, Clock, MapPin, Phone, Star, MoreHorizontal, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useAuth } from './auth/auth-provider';
import { useSort, orderSortOptions } from '@/hooks/use-sort';
import { database } from '@/lib/database';
import { Order } from '@/types/database';

export default function MyOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const { user } = useAuth();
  const { sortedData: sortedOrders, currentSort, setSortBy } = useSort({
    data: orders,
    sortOptions: orderSortOptions,
    defaultSort: 'newest'
  });

  // Load orders
  useEffect(() => {
    const loadOrders = async () => {
      if (!user) return;

      try {
        setLoading(true);
        const userOrders = await database.getOrders(user.id);
        
        // Add mock orders for demo
        const mockOrders: Order[] = [
          {
            id: 'order-1',
            userId: user.id,
            storeId: 'store-1',
            status: 'delivering',
            items: [
              {
                id: 'item-1',
                productId: 'product-1',
                quantity: 1,
                price: 250
              }
            ],
            totals: {
              subtotal: 250,
              deliveryFee: 15,
              tax: 0,
              discount: 0,
              total: 265
            },
            delivery: {
              address: 'الرياض، حي النرجس، شارع الأمير محمد بن عبدالعزيز',
              recipientName: 'سارة أحمد',
              recipientPhone: '+966501234567',
              instructions: 'يرجى الاتصال عند الوصول',
              scheduledFor: new Date(Date.now() + 2 * 60 * 60 * 1000),
              estimatedDelivery: new Date(Date.now() + 2 * 60 * 60 * 1000)
            },
            payment: {
              method: 'credit_card',
              status: 'paid',
              transactionId: 'txn_123456'
            },
            customization: {
              giftWrap: true,
              message: 'كل عام وأنت بخير يا أمي الحبيبة',
              cardType: 'birthday'
            },
            createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
            updatedAt: new Date()
          },
          {
            id: 'order-2',
            userId: user.id,
            storeId: 'store-2',
            status: 'delivered',
            items: [
              {
                id: 'item-2',
                productId: 'product-2',
                quantity: 2,
                price: 180
              }
            ],
            totals: {
              subtotal: 360,
              deliveryFee: 0,
              tax: 0,
              discount: 20,
              total: 340
            },
            delivery: {
              address: 'جدة، حي الزهراء، طريق الأمير سلطان',
              recipientName: 'محمد علي',
              recipientPhone: '+966502345678',
              actualDelivery: new Date(Date.now() - 24 * 60 * 60 * 1000)
            },
            payment: {
              method: 'apple_pay',
              status: 'paid',
              transactionId: 'txn_789012'
            },
            customization: {
              giftWrap: true,
              message: 'مبروك التخرج!',
              cardType: 'graduation'
            },
            createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
          },
          {
            id: 'order-3',
            userId: user.id,
            storeId: 'store-3',
            status: 'preparing',
            items: [
              {
                id: 'item-3',
                productId: 'product-3',
                quantity: 1,
                price: 450
              }
            ],
            totals: {
              subtotal: 450,
              deliveryFee: 25,
              tax: 0,
              discount: 0,
              total: 475
            },
            delivery: {
              address: 'الدمام، حي الفيصلية، شارع الملك فهد',
              recipientName: 'فاطمة محمد',
              recipientPhone: '+966503456789',
              scheduledFor: new Date(Date.now() + 24 * 60 * 60 * 1000),
              estimatedDelivery: new Date(Date.now() + 24 * 60 * 60 * 1000)
            },
            payment: {
              method: 'bank_transfer',
              status: 'paid',
              transactionId: 'txn_345678'
            },
            createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
            updatedAt: new Date()
          }
        ];

        setOrders([...userOrders, ...mockOrders]);
      } catch (error) {
        console.error('Error loading orders:', error);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, [user]);

  const getStatusInfo = (status: Order['status']) => {
    const statusMap = {
      pending: { label: 'في الانتظار', color: 'bg-yellow-500', progress: 10 },
      confirmed: { label: 'مؤكد', color: 'bg-blue-500', progress: 25 },
      preparing: { label: 'قيد التحضير', color: 'bg-orange-500', progress: 50 },
      ready: { label: 'جاهز للتوصيل', color: 'bg-purple-500', progress: 75 },
      delivering: { label: 'في الطريق', color: 'bg-indigo-500', progress: 90 },
      delivered: { label: 'تم التوصيل', color: 'bg-green-500', progress: 100 },
      cancelled: { label: 'ملغي', color: 'bg-red-500', progress: 0 }
    };
    return statusMap[status];
  };

  const getPaymentMethodLabel = (method: string) => {
    const methods = {
      credit_card: 'بطاقة ائتمان',
      debit_card: 'بطاقة خصم',
      apple_pay: 'Apple Pay',
      stc_pay: 'STC Pay',
      bank_transfer: 'تحويل بنكي',
      cash_on_delivery: 'الدفع عند الاستلام'
    };
    return methods[method as keyof typeof methods] || method;
  };

  const filteredOrders = sortedOrders.filter(order => {
    if (statusFilter !== 'all' && order.status !== statusFilter) return false;
    if (searchQuery && !order.id.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !order.delivery.recipientName.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const statusCounts = {
    all: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    confirmed: orders.filter(o => o.status === 'confirmed').length,
    preparing: orders.filter(o => o.status === 'preparing').length,
    delivering: orders.filter(o => o.status === 'delivering').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">جاري تحميل الطلبات...</p>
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
              <h1 className="text-2xl font-bold text-gradient">طلباتي</h1>
              <p className="text-muted-foreground">تتبع حالة طلباتك وتاريخ الشراء</p>
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              {filteredOrders.length} طلب
            </Badge>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث برقم الطلب أو اسم المستلم..."
                className="pr-10 bg-muted/50 border-white/10"
              />
            </div>

            <Select value={currentSort} onValueChange={setSortBy}>
              <SelectTrigger className="w-40 bg-muted/50 border-white/10">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {orderSortOptions.map((option) => (
                  <SelectItem key={option.key} value={option.key}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Status Tabs */}
          <Tabs value={statusFilter} onValueChange={setStatusFilter}>
            <TabsList className="grid w-full grid-cols-4 lg:grid-cols-7 bg-muted/50">
              <TabsTrigger value="all" className="text-xs">
                الكل ({statusCounts.all})
              </TabsTrigger>
              <TabsTrigger value="pending" className="text-xs">
                انتظار ({statusCounts.pending})
              </TabsTrigger>
              <TabsTrigger value="preparing" className="text-xs">
                تحضير ({statusCounts.preparing})
              </TabsTrigger>
              <TabsTrigger value="delivering" className="text-xs">
                توصيل ({statusCounts.delivering})
              </TabsTrigger>
              <TabsTrigger value="delivered" className="text-xs">
                مكتمل ({statusCounts.delivered})
              </TabsTrigger>
              <TabsTrigger value="cancelled" className="text-xs">
                ملغي ({statusCounts.cancelled})
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      <div className="container mx-auto p-4">
        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const statusInfo = getStatusInfo(order.status);
            
            return (
              <Card key={order.id} className="glass border-white/10">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className="w-10 h-10 rounded-lg gradient-mixed flex items-center justify-center">
                        <Package className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">طلب #{order.id.slice(-6)}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Badge className={`${statusInfo.color} text-white`}>
                        {statusInfo.label}
                      </Badge>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>عرض التفاصيل</DropdownMenuItem>
                          <DropdownMenuItem>تتبع الطلب</DropdownMenuItem>
                          <DropdownMenuItem>إعادة الطلب</DropdownMenuItem>
                          {order.status !== 'delivered' && order.status !== 'cancelled' && (
                            <DropdownMenuItem className="text-red-600">
                              إلغاء الطلب
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>حالة الطلب</span>
                      <span>{statusInfo.progress}%</span>
                    </div>
                    <Progress value={statusInfo.progress} className="h-2" />
                  </div>

                  {/* Order Items */}
                  <div className="space-y-2">
                    <h4 className="font-medium">المنتجات:</h4>
                    {order.items.map((item) => (
                      <div key={item.id} className="flex justify-between items-center text-sm">
                        <span>منتج #{item.productId.slice(-6)} × {item.quantity}</span>
                        <span className="font-medium">{item.price} ر.س</span>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  {/* Delivery Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">عنوان التوصيل:</span>
                      </div>
                      <p className="text-muted-foreground pr-6">
                        {order.delivery.address}
                      </p>
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>{order.delivery.recipientName}</span>
                        <span className="text-muted-foreground">
                          {order.delivery.recipientPhone}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {order.delivery.estimatedDelivery && (
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">التوصيل المتوقع:</span>
                          <span className="text-muted-foreground">
                            {new Date(order.delivery.estimatedDelivery).toLocaleString('ar-SA')}
                          </span>
                        </div>
                      )}
                      
                      {order.delivery.actualDelivery && (
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <Truck className="h-4 w-4 text-green-500" />
                          <span className="font-medium">تم التوصيل:</span>
                          <span className="text-muted-foreground">
                            {new Date(order.delivery.actualDelivery).toLocaleString('ar-SA')}
                          </span>
                        </div>
                      )}

                      <div className="flex items-center space-x-2 space-x-reverse">
                        <span className="font-medium">طريقة الدفع:</span>
                        <span className="text-muted-foreground">
                          {getPaymentMethodLabel(order.payment.method)}
                        </span>
                        <Badge variant={order.payment.status === 'paid' ? 'default' : 'secondary'}>
                          {order.payment.status === 'paid' ? 'مدفوع' : 'غير مدفوع'}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Gift Customization */}
                  {order.customization && (
                    <>
                      <Separator />
                      <div className="space-y-2">
                        <h4 className="font-medium">تخصيص الهدية:</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                          {order.customization.giftWrap && (
                            <div className="flex items-center space-x-2 space-x-reverse">
                              <Badge variant="secondary">تغليف هدايا</Badge>
                            </div>
                          )}
                          {order.customization.message && (
                            <div>
                              <span className="font-medium">الرسالة: </span>
                              <span className="text-muted-foreground">
                                "{order.customization.message}"
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </>
                  )}

                  <Separator />

                  {/* Order Total */}
                  <div className="flex justify-between items-center">
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>المجموع الفرعي:</span>
                        <span>{order.totals.subtotal} ر.س</span>
                      </div>
                      {order.totals.deliveryFee > 0 && (
                        <div className="flex justify-between">
                          <span>رسوم التوصيل:</span>
                          <span>{order.totals.deliveryFee} ر.س</span>
                        </div>
                      )}
                      {order.totals.discount > 0 && (
                        <div className="flex justify-between text-green-600">
                          <span>الخصم:</span>
                          <span>-{order.totals.discount} ر.س</span>
                        </div>
                      )}
                    </div>
                    <div className="text-left">
                      <div className="text-2xl font-bold text-primary">
                        {order.totals.total} ر.س
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2 space-x-reverse pt-2">
                    <Button variant="outline" size="sm" className="flex-1 border-white/10">
                      عرض التفاصيل
                    </Button>
                    {order.status === 'delivering' && (
                      <Button size="sm" className="flex-1 gradient-mixed text-white">
                        تتبع الطلب
                      </Button>
                    )}
                    {order.status === 'delivered' && (
                      <Button size="sm" className="flex-1 gradient-mixed text-white">
                        إعادة الطلب
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
              <Package className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">لا توجد طلبات</h3>
            <p className="text-muted-foreground mb-4">
              {statusFilter === 'all' 
                ? 'لم تقم بأي طلبات بعد' 
                : 'لا توجد طلبات بهذه الحالة'
              }
            </p>
            <Button className="gradient-mixed text-white">
              تصفح المتاجر
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}