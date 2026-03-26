import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import SourcingPurchasing from "./pages/SourcingPurchasing";
import Dropshipping from "./pages/Dropshipping";
import PhotosDesigns from "./pages/PhotosDesigns";
import ExtraService from "./pages/ExtraService";
import PrivateLabel from "./pages/PrivateLabel";
import ProductDevelopment from "./pages/ProductDevelopment";
import ShippingLogistics from "./pages/ShippingLogistics";
import AmazonFBA from "./pages/AmazonFBA";
import QualityControl from "./pages/QualityControl";
import PaymentTerms from "./pages/PaymentTerms";
import Products from "./pages/Products";
import AboutUs from "./pages/AboutUs";
import SubmitTicket from "./pages/SubmitTicket";
import { AboutFounder, PaymentInfo, Blog, ImportTutorial, SourcingGuide, FreeGuides, Privacy, Terms } from "./pages/SimplePages";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/sourcing-purchasing" element={<SourcingPurchasing />} />
          <Route path="/dropshipping" element={<Dropshipping />} />
          <Route path="/photos-designs" element={<PhotosDesigns />} />
          <Route path="/extra-service" element={<ExtraService />} />
          <Route path="/private-label" element={<PrivateLabel />} />
          <Route path="/product-development" element={<ProductDevelopment />} />
          <Route path="/shipping-logistics" element={<ShippingLogistics />} />
          <Route path="/amazon-fba" element={<AmazonFBA />} />
          <Route path="/quality-control" element={<QualityControl />} />
          <Route path="/payment-terms" element={<PaymentTerms />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/about-founder" element={<AboutFounder />} />
          <Route path="/payment-info" element={<PaymentInfo />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/import-tutorial" element={<ImportTutorial />} />
          <Route path="/sourcing-guide" element={<SourcingGuide />} />
          <Route path="/free-guides" element={<FreeGuides />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/submit-ticket" element={<SubmitTicket />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
