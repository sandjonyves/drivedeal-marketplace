import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import Index from "./pages/Index";
import VehicleCreate from "./pages/VehicleCreate";
import CatalogIterator from "./pages/CatalogIterator";
import ClientsPage from "./pages/ClientsPage";
import OrderCreate from "./pages/OrderCreate";
import DocumentTemplates from "./pages/DocumentTemplates";
import DocumentBundlePage from "./pages/DocumentBundlePage";
import ObserversPage from "./pages/ObserversPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            {/* Abstract Factory */}
            <Route path="/vehicles/create" element={<VehicleCreate />} />
            {/* Iterator */}
            <Route path="/catalog/iterator" element={<CatalogIterator />} />
            <Route path="/catalog/decorated" element={<CatalogIterator />} />
            {/* Composite */}
            <Route path="/clients" element={<ClientsPage />} />
            {/* Factory Method */}
            <Route path="/orders/create" element={<OrderCreate />} />
            {/* Singleton */}
            <Route path="/documents/templates" element={<DocumentTemplates />} />
            {/* Builder */}
            <Route path="/documents/bundle" element={<DocumentBundlePage />} />
            {/* Adapter - PDF */}
            <Route path="/documents/pdf" element={<DocumentTemplates />} />
            {/* Bridge */}
            <Route path="/forms/generate" element={<DocumentTemplates />} />
            {/* Observer */}
            <Route path="/observers" element={<ObserversPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
