import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import SignUp from "./pages/auth/SignUp";
import Login from "./pages/auth/Login";
import Commitment from "./pages/auth/Commitment";
import Context from "./pages/auth/Context";

// App Pages
import AppLayout from "./components/layout/AppLayout";
import Hoje from "./pages/app/Hoje";
import Comunidade from "./pages/app/Comunidade";
import CaminhoDeFe from "./pages/app/CaminhoDeFe";
import Desafios from "./pages/app/Desafios";
import Perfil from "./pages/app/Perfil";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Index />} />
            <Route path="/auth/signup" element={<SignUp />} />
            <Route path="/auth/login" element={<Login />} />
            <Route path="/auth/commitment" element={<Commitment />} />
            <Route path="/auth/context" element={<Context />} />

            {/* Protected App Routes */}
            <Route path="/app" element={<AppLayout />}>
              <Route index element={<Hoje />} />
              <Route path="comunidade" element={<Comunidade />} />
              <Route path="fe/*" element={<CaminhoDeFe />} />
              <Route path="desafios" element={<Desafios />} />
              <Route path="perfil" element={<Perfil />} />
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
