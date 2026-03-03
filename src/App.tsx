import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Features from "./pages/Features";
import Pricing from "./pages/Pricing";
import Demo from "./pages/Demo";
import Blog from "./pages/Blog";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ResetPassword from "./pages/ResetPassword";
import DashboardLayout from "./components/DashboardLayout";
import Overview from "./pages/dashboard/Overview";
import PlaceholderPage from "./pages/dashboard/PlaceholderPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/features" element={<Features />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/demo" element={<Demo />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route
              path="/dashboard"
              element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}
            >
              <Route index element={<Overview />} />
              <Route path="viral-predictor" element={<PlaceholderPage title="Viral Predictor" description="Predict the virality potential of your content before publishing. Paste your title, thumbnail, and description to get an AI-powered score." />} />
              <Route path="revenue-simulator" element={<PlaceholderPage title="Revenue Simulator" description="Estimate your potential earnings based on views, engagement, and monetization strategies." />} />
              <Route path="topic-explorer" element={<PlaceholderPage title="Topic Explorer" description="Discover trending topics and content ideas in your niche using AI-powered analysis." />} />
              <Route path="competitor-gap" element={<PlaceholderPage title="Competitor Gap" description="Analyze what your competitors are doing and find content gaps you can exploit." />} />
              <Route path="thumbnail-ai" element={<PlaceholderPage title="Thumbnail AI" description="Generate and test thumbnail variations to maximize click-through rates." />} />
              <Route path="script-optimizer" element={<PlaceholderPage title="Script Optimizer" description="Optimize your video scripts for engagement, retention, and virality." />} />
              <Route path="analytics" element={<PlaceholderPage title="Analytics" description="Track your content performance across platforms with detailed analytics." />} />
              <Route path="settings" element={<PlaceholderPage title="Settings" description="Manage your account settings, platform connections, and preferences." />} />
              <Route path="billing" element={<PlaceholderPage title="Billing" description="Manage your subscription, view invoices, and update payment methods." />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
