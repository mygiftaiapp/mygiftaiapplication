import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/components/auth/auth-provider';
import { Toaster } from '@/components/ui/toaster';
import BottomNavigation from '@/components/layout/bottom-navigation';
import Home from '@/components/home';
import GiftAssistant from '@/components/gift-assistant';
import Stores from '@/components/stores';
import MyOrders from '@/components/my-orders';
import MyEvents from '@/components/my-events';
import Profile from '@/components/profile';
import GiftDesign from '@/components/gift-design';
import GroupGift from '@/components/group-gift';
import Support from '@/components/support';
import LoginForm from '@/components/auth/login-form';

// Import tempo routes for storyboards
import routes from "tempo-routes";
import { useRoutes } from "react-router-dom";

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-background text-foreground">
          {/* Tempo routes for storyboards */}
          {import.meta.env.VITE_TEMPO && useRoutes(routes)}
          
          <Routes>
            {/* Auth Routes */}
            <Route path="/login" element={<LoginForm />} />
            
            {/* Main App Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/gift-assistant" element={<GiftAssistant />} />
            <Route path="/stores" element={<Stores />} />
            <Route path="/my-orders" element={<MyOrders />} />
            <Route path="/my-events" element={<MyEvents />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/gift-design" element={<GiftDesign />} />
            <Route path="/group-gift" element={<GroupGift />} />
            <Route path="/support" element={<Support />} />
            
            {/* Tempo routes placeholder */}
            {import.meta.env.VITE_TEMPO && <Route path="/tempobook/*" />}
            
            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          
          <BottomNavigation />
          <Toaster />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;