import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { useAuth } from "@/hooks/use-auth";
import { useAppTranslation } from "@/lib/app-i18n";
import { translatePredictor } from "@/lib/predictor-i18n";
import { useTheme } from "@/components/ThemeProvider";
import { MessageSquare, FileText, BarChart2, Users, HelpCircle, BookOpen, ChevronRight, ArrowRight } from "lucide-react";
import { CASE_TYPES, type CaseType } from "@shared/case-assessment";

const CASE_TYPE_MESSAGE_KEYS: Record<CaseType, Parameters<typeof translatePredictor>[1]> = {
  civil: "caseTypeCivil",
  criminal: "caseTypeCriminal",
  family: "caseTypeFamily",
  property: "caseTypeProperty",
  consumer: "caseTypeConsumer",
};
const DATE_LOCALES = {
  english: "en-IN",
  hindi: "hi-IN",
  marathi: "mr-IN",
  tamil: "ta-IN",
  telugu: "te-IN",
} as const;

export default function Dashboard() {
  const { user } = useAuth();
  const t = useAppTranslation();
  const { language } = useTheme();
  const [date, setDate] = useState(new Date());
  const [quizScore, setQuizScore] = useState<string | null>(null);
  const [lastChatbotQuestion, setLastChatbotQuestion] = useState<{ question: string; answer: string; timestamp: Date } | null>(null);
  const [lastPrediction, setLastPrediction] = useState<{ caseType: CaseType; timestamp: string } | null>(null);
  
  // Get user data from localStorage on mount
  useEffect(() => {
    // Check for quiz score
    const storedScore = localStorage.getItem("lawmate_quiz_score");
    if (storedScore) {
      setQuizScore(storedScore);
    }
    
    // Check for last chatbot interaction
    const storedChatbot = localStorage.getItem("lawmate_last_chatbot");
    if (storedChatbot) {
      setLastChatbotQuestion(JSON.parse(storedChatbot));
    }
    
    // Check for last prediction
    const storedPrediction = localStorage.getItem("lawmate_last_prediction");
    if (storedPrediction) {
      try {
        const parsed = JSON.parse(storedPrediction) as { caseType?: unknown; timestamp?: unknown; assessmentOnly?: unknown };
        if (parsed.assessmentOnly === true && typeof parsed.caseType === "string" && CASE_TYPES.includes(parsed.caseType as CaseType) && typeof parsed.timestamp === "string") {
          setLastPrediction({ caseType: parsed.caseType as CaseType, timestamp: parsed.timestamp });
        }
      } catch (error) {
        console.error("Could not read the latest case assessment:", error);
      }
    }
  }, []);

  return (
    <DashboardLayout title={t("dashboard")}>
      {/* Greeting Section */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
              {t(new Date().getHours() < 12 ? "goodMorning" : new Date().getHours() < 18 ? "goodAfternoon" : "goodEvening")}, {user?.name || user?.username}!
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              {new Intl.DateTimeFormat(DATE_LOCALES[language], { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(date)}
            </p>
          </div>
          
          {quizScore && (
            <div className="mt-4 md:mt-0">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200">
                <HelpCircle className="h-4 w-4 mr-1" />
                {t("quizScore")}: <span className="font-bold ml-1">{quizScore}</span>
              </span>
            </div>
          )}
        </div>
      </div>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Last Chatbot Q&A */}
        <Card>
          <CardHeader className="flex flex-row justify-between items-start space-y-0 pb-2">
            <CardTitle className="text-lg">{t("lastChatQuestion")}</CardTitle>
            {lastChatbotQuestion && 
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {new Date(lastChatbotQuestion.timestamp).toLocaleDateString()}
              </span>
            }
          </CardHeader>
          <CardContent>
            {lastChatbotQuestion ? (
              <>
                <p className="text-sm font-medium text-slate-800 dark:text-white">"{lastChatbotQuestion.question}"</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 line-clamp-3">{lastChatbotQuestion.answer}</p>
              </>
            ) : (
              <p className="text-sm text-slate-600 dark:text-slate-300">{t("noRecentChat")}</p>
            )}
          </CardContent>
          <CardFooter>
            <Link href="/chatbot">
              <Button variant="link" className="p-0 h-auto text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300">
                {t("openChatbot")} <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
        
        {/* Last Case Prediction */}
        <Card>
          <CardHeader className="flex flex-row justify-between items-start space-y-0 pb-2">
            <CardTitle className="text-lg">{translatePredictor(language, "assessmentReviewTitle")}</CardTitle>
            {lastPrediction && 
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {new Date(lastPrediction.timestamp).toLocaleDateString(DATE_LOCALES[language])}
              </span>
            }
          </CardHeader>
          <CardContent>
            {lastPrediction ? (
              <>
                <p className="text-sm font-medium text-slate-800 dark:text-white">{translatePredictor(language, CASE_TYPE_MESSAGE_KEYS[lastPrediction.caseType])}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{translatePredictor(language, "assessmentReportTitle")}</p>
                <p className="mt-1 text-xs text-amber-700 dark:text-amber-300">{translatePredictor(language, "modelUnavailableShort")}</p>
              </>
            ) : (
              <p className="text-sm text-slate-600 dark:text-slate-300">{translatePredictor(language, "noLatestAssessment")}</p>
            )}
          </CardContent>
          <CardFooter>
            <Link href="/success-predictor">
              <Button variant="link" className="p-0 h-auto text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300">
                {translatePredictor(language, "reviewCaseReadiness")} <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
        
        {/* Daily Legal Tip */}
        <Card>
          <CardHeader className="flex flex-row justify-between items-start space-y-0 pb-2">
            <CardTitle className="text-lg">{t("dailyTip")}</CardTitle>
            <BookOpen className="h-5 w-5 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {t("dailyTipText")}
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/legal-quiz">
              <Button variant="link" className="p-0 h-auto text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300">
                {t("testKnowledge")} <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
      
      {/* Quick Access Cards */}
      <h3 className="text-xl font-bold text-slate-800 dark:text-white mt-8 mb-4">{t("quickAccess")}</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Legal Chatbot Card */}
        <Link href="/chatbot">
          <Card className="cursor-pointer hover:shadow-md transition-all duration-200 hover:border-primary-200 dark:hover:border-primary-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <ArrowRight className="h-5 w-5 text-slate-400" />
              </div>
              <CardTitle className="mb-2">{t("chatbot")}</CardTitle>
              <CardDescription>{t("legalChatbotDesc")}</CardDescription>
            </CardContent>
          </Card>
        </Link>
        
        {/* Document Generator Card */}
        <Link href="/document-generator">
          <Card className="cursor-pointer hover:shadow-md transition-all duration-200 hover:border-primary-200 dark:hover:border-primary-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <ArrowRight className="h-5 w-5 text-slate-400" />
              </div>
              <CardTitle className="mb-2">{t("documents")}</CardTitle>
              <CardDescription>{t("documentGeneratorDesc")}</CardDescription>
            </CardContent>
          </Card>
        </Link>
        
        {/* Success Rate Predictor Card */}
        <Link href="/success-predictor">
          <Card className="cursor-pointer hover:shadow-md transition-all duration-200 hover:border-primary-200 dark:hover:border-primary-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                  <BarChart2 className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <ArrowRight className="h-5 w-5 text-slate-400" />
              </div>
              <CardTitle className="mb-2">{t("predictor")}</CardTitle>
              <CardDescription>{t("predictorDesc")}</CardDescription>
            </CardContent>
          </Card>
        </Link>
        
        {/* Lawyer Recommendations Card */}
        <Link href="/lawyer-recommendations">
          <Card className="cursor-pointer hover:shadow-md transition-all duration-200 hover:border-primary-200 dark:hover:border-primary-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                  <Users className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                </div>
                <ArrowRight className="h-5 w-5 text-slate-400" />
              </div>
              <CardTitle className="mb-2">{t("lawyers")}</CardTitle>
              <CardDescription>{t("lawyerRecommendationsDesc")}</CardDescription>
            </CardContent>
          </Card>
        </Link>
        
        {/* Legal Quiz Card */}
        <Link href="/legal-quiz">
          <Card className="cursor-pointer hover:shadow-md transition-all duration-200 hover:border-primary-200 dark:hover:border-primary-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                  <HelpCircle className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                </div>
                <ArrowRight className="h-5 w-5 text-slate-400" />
              </div>
              <CardTitle className="mb-2">{t("quiz")}</CardTitle>
              <CardDescription>{t("quizDesc")}</CardDescription>
            </CardContent>
          </Card>
        </Link>
      </div>
    </DashboardLayout>
  );
}
