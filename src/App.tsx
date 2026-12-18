import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import ProjectPage from "./pages/ProjectPage";
import Portfolio from "./pages/Portfolio";
import NotFound from "./pages/NotFound";
import { Helmet } from "react-helmet-async";
import { SITE, langFromPath, toEnPath, toRoPath } from "@/lib/i18n";

const queryClient = new QueryClient();

// Start each new page at the top (hash links like /#contact handle their own scrolling)
// (switching language keeps the scroll position)
const ScrollToTop = () => {
  const { pathname, hash, state } = useLocation();
  useEffect(() => {
    if (!hash && !(state as { keepScroll?: boolean } | null)?.keepScroll) window.scrollTo(0, 0);
  }, [pathname, hash, state]);
  return null;
};

// <html lang> plus hreflang links pointing at both language versions of the page
const LangMeta = () => {
  const { pathname } = useLocation();
  const lang = langFromPath(pathname);
  const en = SITE + toEnPath(pathname);
  const ro = SITE + toRoPath(pathname);
  return (
    <Helmet htmlAttributes={{ lang }}>
      <link rel="alternate" hrefLang="en" href={en} />
      <link rel="alternate" hrefLang="ro" href={ro} />
      <link rel="alternate" hrefLang="x-default" href={en} />
      <meta property="og:locale" content={lang === "ro" ? "ro_RO" : "en_GB"} />
    </Helmet>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <LangMeta />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/project/:slug" element={<ProjectPage />} />
          <Route path="/ro" element={<Index />} />
          <Route path="/ro/portfolio" element={<Portfolio />} />
          <Route path="/ro/project/:slug" element={<ProjectPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
