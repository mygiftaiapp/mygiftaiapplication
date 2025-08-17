import { useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  Calendar,
  User,
  MessageCircle,
  Package,
  Sparkles,
  Store,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const navigationItems = [
  {
    id: "home",
    label: "الرئيسية",
    icon: Home,
    path: "/",
  },
  {
    id: "stores",
    label: "المتاجر",
    icon: Store,
    path: "/stores",
  },
  {
    id: "ai-assistant",
    label: "المساعد الذكي",
    icon: Sparkles,
    path: "/gift-assistant",
    badge: "AI",
    special: true,
  },
  {
    id: "orders",
    label: "طلباتي",
    icon: Package,
    path: "/my-orders",
  },
  {
    id: "profile",
    label: "الملف الشخصي",
    icon: User,
    path: "/profile",
  },
];

export default function BottomNavigation() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="glass-dark border-t border-white/10 px-4 py-2">
        <div className="flex items-center justify-around max-w-md mx-auto">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={cn(
                  "flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-200 relative",
                  "hover:bg-white/10 active:scale-95",
                  isActive && !item.special && "bg-primary/20 shadow-glow",
                  item.special &&
                    "gradient-mixed text-white hover:opacity-90 shadow-glow",
                )}
              >
                <div className="relative">
                  <Icon
                    className={cn(
                      "h-5 w-5 mb-1 transition-colors",
                      isActive && !item.special
                        ? "text-primary"
                        : item.special
                          ? "text-white"
                          : "text-muted-foreground",
                    )}
                  />
                  {item.badge && (
                    <Badge
                      className={cn(
                        "absolute -top-2 -right-2 h-4 px-1 text-xs font-bold",
                        "bg-yellow-400 text-black",
                      )}
                    >
                      {item.badge}
                    </Badge>
                  )}
                </div>
                <span
                  className={cn(
                    "text-xs font-medium transition-colors",
                    isActive && !item.special
                      ? "text-primary"
                      : item.special
                        ? "text-white"
                        : "text-muted-foreground",
                  )}
                >
                  {item.label}
                </span>
                {isActive && !item.special && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
