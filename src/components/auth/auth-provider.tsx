import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { User } from "@/types/database";
import { database } from "@/lib/database";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (
    email: string,
    password: string,
  ) => Promise<{ success: boolean; error?: string }>;
  register: (
    userData: RegisterData,
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (
    updates: Partial<User>,
  ) => Promise<{ success: boolean; error?: string }>;
  isAuthenticated: boolean;
}

interface RegisterData {
  email: string;
  password: string;
  name: string;
  phone?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth state
  useEffect(() => {
    const initAuth = async () => {
      try {
        // Check for stored auth token/session
        const storedUserId = localStorage.getItem("userId");
        if (storedUserId) {
          const userData = await database.getUser(storedUserId);
          if (userData) {
            setUser(userData);
          } else {
            localStorage.removeItem("userId");
          }
        }
      } catch (error) {
        console.error("Error initializing auth:", error);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (
    email: string,
    password: string,
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      setLoading(true);

      // Mock authentication - replace with actual auth service
      if (email === "demo@hediati.app" && password === "demo123") {
        // Create or get demo user
        let userData = await database.getUser("demo-user");
        if (!userData) {
          userData = await database.createUser({
            email: "demo@hediati.app",
            name: "مستخدم تجريبي",
            phone: "+966501234567",
            role: "user",
            preferences: {
              language: "ar",
              currency: "SAR",
              notifications: {
                email: true,
                sms: true,
                push: true,
              },
            },
          });
        }

        setUser(userData);
        localStorage.setItem("userId", userData.id);

        // Track login event
        await database.trackEvent({
          type: "user_action",
          userId: userData.id,
          sessionId: `session-${Date.now()}`,
          data: {
            action: "login",
            method: "email",
          },
          timestamp: new Date(),
        });

        return { success: true };
      } else {
        return { success: false, error: "بيانات الدخول غير صحيحة" };
      }
    } catch (error) {
      console.error("Login error:", error);
      return { success: false, error: "حدث خطأ أثناء تسجيل الدخول" };
    } finally {
      setLoading(false);
    }
  };

  const register = async (
    userData: RegisterData,
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      setLoading(true);

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(userData.email)) {
        return { success: false, error: "صيغة البريد الإلكتروني غير صحيحة" };
      }

      // Check if user already exists (mock check)
      const existingUser = await database.getUser("existing-check");
      if (userData.email === "existing@example.com") {
        return { success: false, error: "البريد الإلكتروني مستخدم بالفعل" };
      }

      // Create new user
      const newUser = await database.createUser({
        email: userData.email,
        name: userData.name,
        phone: userData.phone,
        role: "user",
        preferences: {
          language: "ar",
          currency: "SAR",
          notifications: {
            email: true,
            sms: false,
            push: true,
          },
        },
      });

      setUser(newUser);
      localStorage.setItem("userId", newUser.id);

      // Track registration event
      await database.trackEvent({
        type: "user_action",
        userId: newUser.id,
        sessionId: `session-${Date.now()}`,
        data: {
          action: "register",
          method: "email",
        },
        timestamp: new Date(),
      });

      return { success: true };
    } catch (error) {
      console.error("Registration error:", error);
      return { success: false, error: "حدث خطأ أثناء إنشاء الحساب" };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("userId");

    // Track logout event
    if (user) {
      database.trackEvent({
        type: "user_action",
        userId: user.id,
        sessionId: `session-${Date.now()}`,
        data: {
          action: "logout",
        },
        timestamp: new Date(),
      });
    }
  };

  const updateProfile = async (
    updates: Partial<User>,
  ): Promise<{ success: boolean; error?: string }> => {
    if (!user) {
      return { success: false, error: "المستخدم غير مسجل الدخول" };
    }

    try {
      const updatedUser = await database.updateUser(user.id, updates);
      if (updatedUser) {
        setUser(updatedUser);
        return { success: true };
      } else {
        return { success: false, error: "فشل في تحديث البيانات" };
      }
    } catch (error) {
      console.error("Profile update error:", error);
      return { success: false, error: "حدث خطأ أثناء تحديث البيانات" };
    }
  };

  const value: AuthContextType = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

// Higher-order component for protected routes
export function withAuth<P extends object>(Component: React.ComponentType<P>) {
  return function AuthenticatedComponent(props: P) {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">جاري التحميل...</p>
          </div>
        </div>
      );
    }

    if (!isAuthenticated) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h2 className="text-xl font-bold mb-4">يجب تسجيل الدخول</h2>
            <p className="text-muted-foreground mb-4">
              يرجى تسجيل الدخول للوصول إلى هذه الصفحة
            </p>
            <button
              onClick={() => (window.location.href = "/login")}
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md"
            >
              تسجيل الدخول
            </button>
          </div>
        </div>
      );
    }

    return <Component {...props} />;
  };
}
