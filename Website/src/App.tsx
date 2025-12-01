import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
// import { EventDetail } from '@/components/EventDetails';
import NotFound from "./pages/NotFound";
import IOTrix from "./pages/events/IOTrix";
import StealthFlags from "./pages/events/StealthFlags";
import APIAvengers from "./pages/events/APIAvengers";
import AIFication from "./pages/events/AIFication";
import { Ambassadors } from "./pages/Ambassadors";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/ambassadors" element={<Ambassadors />} />
          {/* Individual Event Routes */}
          <Route path="/events/iotrix" element={<IOTrix />} />
          <Route path="/events/stealthflags" element={<StealthFlags />} />
          <Route path="/events/api-avengers" element={<APIAvengers />} />
          <Route path="/events/ai-fication" element={<AIFication />} />
          {/* Fallback dynamic route for any new events */}
          {/* <Route path="/events/:slug" element={<EventDetail />} /> */}
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;