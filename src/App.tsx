import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "./pages/NotFound.tsx";
import Login from "./pages/Login.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import SiteDetailPage from "./pages/SiteDetail.tsx";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
// Sarah Tynan Flowers website
import FlowersLayout from "./pages/flowers/FlowersLayout.tsx";
import FlowersHome from "./pages/flowers/FlowersHome.tsx";
import FlowersAbout from "./pages/flowers/FlowersAbout.tsx";
import FlowersServices from "./pages/flowers/FlowersServices.tsx";
import FlowersGallery from "./pages/flowers/FlowersGallery.tsx";
import FlowersContact from "./pages/flowers/FlowersContact.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Sarah Tynan Flowers public website */}
            <Route element={<FlowersLayout />}>
              <Route index element={<Navigate to="/flowers" replace />} />
              <Route path="/flowers" element={<FlowersHome />} />
              <Route path="/flowers/about" element={<FlowersAbout />} />
              <Route path="/flowers/services" element={<FlowersServices />} />
              <Route path="/flowers/gallery" element={<FlowersGallery />} />
              <Route path="/flowers/contact" element={<FlowersContact />} />
            </Route>

            {/* Admin / deploy hub (protected) */}
            <Route path="/login" element={<Login />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/sites/:id"
              element={
                <ProtectedRoute>
                  <SiteDetailPage />
                </ProtectedRoute>
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
