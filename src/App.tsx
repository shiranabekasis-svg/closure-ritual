import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RitualProvider } from "@/contexts/RitualContext";
import { AnimatePresence } from "framer-motion";
import Index from "./pages/Index";
import IntroPage from "./pages/IntroPage";
import InfoPage from "./pages/InfoPage";
import StagesPage from "./pages/StagesPage";
import Stage1Page from "./pages/Stage1Page";
import Stage2Page from "./pages/Stage2Page";
import Stage3Page from "./pages/Stage3Page";
import Stage4Page from "./pages/Stage6Page";
import Stage5Page from "./pages/Stage7Page";
import ClosingPage from "./pages/ClosingPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <RitualProvider>
        <BrowserRouter>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/intro" element={<IntroPage />} />
              <Route path="/info" element={<InfoPage />} />
              <Route path="/stages" element={<StagesPage />} />
              <Route path="/stage/1" element={<Stage1Page />} />
              <Route path="/stage/2" element={<Stage2Page />} />
              <Route path="/stage/3" element={<Stage3Page />} />
              <Route path="/stage/4" element={<Stage4Page />} />
              <Route path="/stage/5" element={<Stage5Page />} />
              <Route path="/closing" element={<ClosingPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </BrowserRouter>
      </RitualProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
