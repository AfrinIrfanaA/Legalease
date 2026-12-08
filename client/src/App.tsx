import { useEffect } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { queryClient } from "./lib/queryClient";
import { Switch, Route } from "wouter";
import AuthPage from "@/pages/auth-page";
import Dashboard from "@/pages/dashboard";
import NotFound from "@/pages/not-found";
import Chatbot from "@/pages/chatbot";
import ChatHistory from "@/pages/chat-history";
import DocumentGenerator from "@/pages/document-generator";
import SuccessPredictor from "@/pages/success-predictor";
import LawyerRecommendations from "@/pages/lawyer-recommendations";
import LegalQuiz from "@/pages/legal-quiz";
import Settings from "@/pages/settings";
import LawyerPortal from "@/pages/lawyer-portal";
import { ProtectedRoute } from "./lib/protected-route";
import { AuthProvider } from "@/hooks/use-auth";
import { useAuth } from "@/hooks/use-auth";
import { useTheme } from "@/components/ThemeProvider";

function PersistedPreferences() {
  const { user } = useAuth();
  const { setTheme, setLanguage } = useTheme();

  useEffect(() => {
    if (!user) return;
    let active = true;
    fetch("/api/settings", { credentials: "include", cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Settings request failed (${response.status})`);
        return response.json() as Promise<{ theme?: string; fontSize?: string; language?: string }>;
      })
      .then((settings) => {
        if (!active) return;
        if (["light", "dark", "system"].includes(settings.theme || "")) {
          setTheme(settings.theme as "light" | "dark" | "system");
        }
        if (["small", "medium", "large"].includes(settings.fontSize || "")) {
          document.documentElement.dataset.fontSize = settings.fontSize;
        }
        const languageCodes: Record<string, string> = { english: "en", hindi: "hi", marathi: "mr", tamil: "ta", telugu: "te" };
        if (settings.language && languageCodes[settings.language]) {
          setLanguage(settings.language as "english" | "hindi" | "marathi" | "tamil" | "telugu");
        }
      })
      .catch((error) => console.error("Failed to apply saved user preferences", error));
    return () => { active = false; };
  }, [user?.id, setTheme, setLanguage]);

  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <ProtectedRoute path="/" component={Dashboard} />} />
      <Route path="/auth" component={AuthPage} />
      <Route path="/dashboard" component={() => <ProtectedRoute path="/dashboard" component={Dashboard} />} />
      <Route path="/chatbot" component={() => <ProtectedRoute path="/chatbot" component={Chatbot} />} />
      <Route path="/chat-history" component={() => <ProtectedRoute path="/chat-history" component={ChatHistory} />} />
      <Route path="/document-generator" component={() => <ProtectedRoute path="/document-generator" component={DocumentGenerator} />} />
      <Route path="/success-predictor" component={() => <ProtectedRoute path="/success-predictor" component={SuccessPredictor} />} />
      <Route path="/lawyer-recommendations" component={() => <ProtectedRoute path="/lawyer-recommendations" component={LawyerRecommendations} />} />
      <Route path="/legal-quiz" component={() => <ProtectedRoute path="/legal-quiz" component={LegalQuiz} />} />
      <Route path="/settings" component={() => <ProtectedRoute path="/settings" component={Settings} />} />
      <Route path="/lawyer-portal" component={() => <ProtectedRoute path="/lawyer-portal" component={LawyerPortal} />} />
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
          <PersistedPreferences />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
