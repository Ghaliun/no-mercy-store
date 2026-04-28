import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./components/ui/theme-provider";
import Home from "./pages/Home";
import Terms from "./pages/Terms";
import ActivateFree from "./pages/ActivateFree";
import ActivatePremium from "./pages/ActivatePremium";
import AdminPanel from "./pages/AdminPanel";
import OwnerLogin from "./pages/OwnerLogin";
import OwnerSetup from "./pages/OwnerSetup";
import StaffLogin from "./pages/StaffLogin";
import StaffDashboard from "./pages/StaffDashboard";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/terms" component={Terms} />
      <Route path="/activate-free" component={ActivateFree} />
      <Route path="/activate-premium" component={ActivatePremium} />
      <Route path="/owner/setup" component={OwnerSetup} />
      <Route path="/owner/login" component={OwnerLogin} />
      <Route path="/admin" component={AdminPanel} />
      <Route path="/staff/login" component={StaffLogin} />
      <Route path="/staff/dashboard" component={StaffDashboard} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
