import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Terms from "./pages/Terms.tsx";
import BuildYourBar from "./pages/BuildYourBar.tsx";
import CocktailWorkshops from "./pages/CocktailWorkshops.tsx";
import WorkshopOption1 from "./pages/workshops/Option1.tsx";
import WorkshopOption2 from "./pages/workshops/Option2.tsx";
import WorkshopOption3 from "./pages/workshops/Option3.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/build-your-bar" element={<BuildYourBar />} />
          <Route path="/cocktail-workshops" element={<CocktailWorkshops />} />
          <Route path="/cocktail-workshops/1" element={<WorkshopOption1 />} />
          <Route path="/cocktail-workshops/2" element={<WorkshopOption2 />} />
          <Route path="/cocktail-workshops/3" element={<WorkshopOption3 />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
