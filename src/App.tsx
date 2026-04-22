import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PublicLayout } from "@/components/public/PublicLayout";
import Index from "./pages/Index";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import LoansPage from "./pages/LoansPage";
import DigitalBankingPage from "./pages/DigitalBankingPage";
import ContactPage from "./pages/ContactPage";
import FAQPage from "./pages/FAQPage";
import BranchesPage from "./pages/BranchesPage";
import NewsPage from "./pages/NewsPage";
import CareersPage from "./pages/CareersPage";
import SavingsPage from "./pages/SavingsPage";
import CheckingPage from "./pages/CheckingPage";
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
import CorporatePage from "./pages/CorporatePage";
import AgencyPage from "./pages/AgencyPage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import CompliancePage from "./pages/CompliancePage";
import CookiesPage from "./pages/CookiesPage";
<<<<<<< HEAD
=======
=======
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import CorporatePage from "./pages/CorporatePage";
import AgencyPage from "./pages/AgencyPage";
>>>>>>> ee41f2a27cde2f73727980a155dde8e972088d82
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/loans" element={<LoansPage />} />
            <Route path="/digital-banking" element={<DigitalBankingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/branches" element={<BranchesPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/savings" element={<SavingsPage />} />
            <Route path="/checking" element={<CheckingPage />} />
            <Route path="/corporate" element={<CorporatePage />} />
            <Route path="/agency" element={<AgencyPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
<<<<<<< HEAD
            <Route path="/compliance" element={<CompliancePage />} />
            <Route path="/cookies" element={<CookiesPage />} />
=======
<<<<<<< HEAD
            <Route path="/compliance" element={<CompliancePage />} />
            <Route path="/cookies" element={<CookiesPage />} />
=======
>>>>>>> ee41f2a27cde2f73727980a155dde8e972088d82
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
