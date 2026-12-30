import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { BriefProvider } from "./contexts/BriefContext";
import BriefDrawer from "./components/BriefDrawer";
import BrandHome from "./pages/BrandHome";
import Trends from "./pages/Trends";
import Advantages from "./pages/Advantages";
import Home from "./pages/Home";
import Evolution from "./pages/Evolution";
import Crafts from "./pages/Crafts";
import Standards from "./pages/Standards";
import Contact from "./pages/Contact";
import CaseDetail from "./pages/CaseDetail";
import { useEffect } from "react";

// 路由变化时自动滚动到页面顶部
function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);
  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Switch>
      <Route path="/" component={BrandHome} />
      <Route path="/trends" component={Trends} />
      <Route path="/advantages" component={Advantages} />
      <Route path="/cases" component={Home} />
      <Route path="/crafts" component={Crafts} />
      <Route path="/evolution" component={Evolution} />
      <Route path="/standards" component={Standards} />
      <Route path="/contact" component={Contact} />
      <Route path="/case/:id" component={CaseDetail} />
      <Route path="/404" component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
    </>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <BriefProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
            <BriefDrawer />
          </TooltipProvider>
        </BriefProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
