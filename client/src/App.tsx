import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { queryClient } from "./lib/queryClient";
import { Switch, Route, useLocation } from "wouter";
import Login from "@/pages/login";
import Register from "@/pages/register";
import Dashboard from "@/pages/dashboard";
import NotFound from "@/pages/not-found";
import Chatbot from "@/pages/chatbot";
import DocumentGenerator from "@/pages/document-generator";
import SuccessPredictor from "@/pages/success-predictor";
import LawyerRecommendations from "@/pages/lawyer-recommendations";
import LegalQuiz from "@/pages/legal-quiz";
import { useAuth } from "./context/AuthContext";
import { useEffect } from "react";

function Router() {
  const { isAuthenticated } = useAuth();
  const [location, setLocation] = useLocation();

  useEffect(() => {
    // Redirect to login if not authenticated and trying to access protected routes
    const protectedRoutes = [
      '/dashboard', 
      '/chatbot', 
      '/document-generator', 
      '/success-predictor', 
      '/lawyer-recommendations',
      '/legal-quiz'
    ];
    
    if (!isAuthenticated && protectedRoutes.includes(location)) {
      setLocation('/login');
    }
    
    // Redirect to dashboard if authenticated and trying to access auth routes
    if (isAuthenticated && (location === '/login' || location === '/register' || location === '/')) {
      setLocation('/dashboard');
    }
  }, [isAuthenticated, location, setLocation]);

  return (
    <Switch>
      <Route path="/" component={Login} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/chatbot" component={Chatbot} />
      <Route path="/document-generator" component={DocumentGenerator} />
      <Route path="/success-predictor" component={SuccessPredictor} />
      <Route path="/lawyer-recommendations" component={LawyerRecommendations} />
      <Route path="/legal-quiz" component={LegalQuiz} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
