import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { queryClient } from "./lib/queryClient";
import { Switch, Route } from "wouter";
import AuthPage from "@/pages/auth-page";
import Dashboard from "@/pages/dashboard";
import NotFound from "@/pages/not-found";
import Chatbot from "@/pages/chatbot";
import DocumentGenerator from "@/pages/document-generator";
import SuccessPredictor from "@/pages/success-predictor";
import LawyerRecommendations from "@/pages/lawyer-recommendations";
import LegalQuiz from "@/pages/legal-quiz";
import Settings from "@/pages/settings";
import { ProtectedRoute } from "./lib/protected-route";
import { AuthProvider } from "@/hooks/use-auth";

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <ProtectedRoute path="/" component={Dashboard} />} />
      <Route path="/auth" component={AuthPage} />
      <Route path="/dashboard" component={() => <ProtectedRoute path="/dashboard" component={Dashboard} />} />
      <Route path="/chatbot" component={() => <ProtectedRoute path="/chatbot" component={Chatbot} />} />
      <Route path="/document-generator" component={() => <ProtectedRoute path="/document-generator" component={DocumentGenerator} />} />
      <Route path="/success-predictor" component={() => <ProtectedRoute path="/success-predictor" component={SuccessPredictor} />} />
      <Route path="/lawyer-recommendations" component={() => <ProtectedRoute path="/lawyer-recommendations" component={LawyerRecommendations} />} />
      <Route path="/legal-quiz" component={() => <ProtectedRoute path="/legal-quiz" component={LegalQuiz} />} />
      <Route path="/settings" component={() => <ProtectedRoute path="/settings" component={Settings} />} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
