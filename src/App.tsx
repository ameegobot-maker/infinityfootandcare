import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";

import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Conditions from "./pages/Conditions";
import ConditionDetail from "./pages/ConditionDetail";
import Contact from "./pages/Contact";
import PatientResources from "./pages/PatientResources";
import NewPatientInfo from "./pages/NewPatientInfo";
import NewPatientForms from "./pages/NewPatientForms";
import Insurance from "./pages/Insurance";
import CashPay from "./pages/CashPay";
import DrTakashima from "./pages/DrTakashima";
import DrPatel from "./pages/DrPatel";
import DeSoto from "./pages/locations/DeSoto";
import Dallas from "./pages/locations/Dallas";
import Sunnyvale from "./pages/locations/Sunnyvale";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import RequestAppointment from "./pages/RequestAppointment";
import Surgery from "./pages/Surgery";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />

            <Route path="/services" element={<Services />} />
            <Route path="/services/:serviceId" element={<ServiceDetail />} />
            <Route path="/conditions" element={<Conditions />} />
            <Route path="/conditions/:conditionId" element={<ConditionDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/patient-resources" element={<PatientResources />} />
            <Route path="/new-patient-information" element={<NewPatientInfo />} />
            <Route path="/new-patient-forms" element={<NewPatientForms />} />
            <Route path="/insurance" element={<Insurance />} />
            <Route path="/cash-pay" element={<CashPay />} />
            <Route path="/dr-shiori-takashima" element={<DrTakashima />} />
            <Route path="/dr-parul-patel" element={<DrPatel />} />
            <Route path="/locations/desoto" element={<DeSoto />} />
            <Route path="/locations/dallas" element={<Dallas />} />
            <Route path="/locations/sunnyvale" element={<Sunnyvale />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/request-an-appointment" element={<RequestAppointment />} />
            <Route path="/surgery" element={<Surgery />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
