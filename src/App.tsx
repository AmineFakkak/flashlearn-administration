// Main App - hna kaybda kolchi
// React Router + Routes + Providers
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Formations from "./pages/Formations";
import Sessions from "./pages/Sessions";
import Formateurs from "./pages/Formateurs";
import Salles from "./pages/Salles";
import Inscriptions from "./pages/Inscriptions";
import Paiements from "./pages/Paiements";
import CRM from "./pages/CRM";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import { ROUTES } from "./utils/constants";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Redirect mn / l login */}
          <Route path={ROUTES.HOME} element={<Navigate to={ROUTES.LOGIN} replace />} />
          
          {/* Login page - bla protection */}
          <Route path={ROUTES.LOGIN} element={<Login />} />
          
          {/* Protected routes - khass tkoun authenticated */}
          <Route path={ROUTES.DASHBOARD} element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path={ROUTES.FORMATIONS} element={<ProtectedRoute><Formations /></ProtectedRoute>} />
          <Route path={ROUTES.SESSIONS} element={<ProtectedRoute><Sessions /></ProtectedRoute>} />
          <Route path={ROUTES.FORMATEURS} element={<ProtectedRoute><Formateurs /></ProtectedRoute>} />
          <Route path={ROUTES.SALLES} element={<ProtectedRoute><Salles /></ProtectedRoute>} />
          <Route path={ROUTES.INSCRIPTIONS} element={<ProtectedRoute><Inscriptions /></ProtectedRoute>} />
          <Route path={ROUTES.PAIEMENTS} element={<ProtectedRoute><Paiements /></ProtectedRoute>} />
          <Route path={ROUTES.CRM} element={<ProtectedRoute><CRM /></ProtectedRoute>} />
          
          {/* 404 - ila path makayninch */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
