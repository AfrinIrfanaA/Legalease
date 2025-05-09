import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import { formatDate, getGreeting } from "@/lib/utils";
import { MessageSquare, FileText, BarChart2, Users, HelpCircle, BookOpen, ChevronRight, ArrowRight } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();
  const [date, setDate] = useState(new Date());
  const [quizScore, setQuizScore] = useState<string | null>(null);
  const [lastChatbotQuestion, setLastChatbotQuestion] = useState<{ question: string; answer: string; timestamp: Date } | null>(null);
  const [lastPrediction, setLastPrediction] = useState<{ caseType: string; successRate: number; timestamp: Date } | null>(null);
  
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
      setLastPrediction(JSON.parse(storedPrediction));
    }
  }, []);

  return (
    <DashboardLayout title="Dashboard">
      {/* Greeting Section */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
              {getGreeting()}, {user?.name}!
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              {formatDate(date)}
            </p>
          </div>
          
          {quizScore && (
            <div className="mt-4 md:mt-0">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200">
                <HelpCircle className="h-4 w-4 mr-1" />
                Quiz Score: <span className="font-bold ml-1">{quizScore}</span>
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
            <CardTitle className="text-lg">Last Chatbot Question</CardTitle>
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
              <p className="text-sm text-slate-600 dark:text-slate-300">No recent chatbot conversations found.</p>
            )}
          </CardContent>
          <CardFooter>
            <Link href="/chatbot">
              <Button variant="link" className="p-0 h-auto text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300">
                Open Chatbot <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
        
        {/* Last Case Prediction */}
        <Card>
          <CardHeader className="flex flex-row justify-between items-start space-y-0 pb-2">
            <CardTitle className="text-lg">Last Case Prediction</CardTitle>
            {lastPrediction && 
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {new Date(lastPrediction.timestamp).toLocaleDateString()}
              </span>
            }
          </CardHeader>
          <CardContent>
            {lastPrediction ? (
              <>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-slate-600 dark:text-slate-300">{lastPrediction.caseType}</p>
                  <div className={`px-2 py-1 text-xs font-medium rounded-full ${
                    lastPrediction.successRate >= 70 ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200' :
                    lastPrediction.successRate >= 40 ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200' :
                    'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                  }`}>
                    {lastPrediction.successRate}% Success
                  </div>
                </div>
                <div className="mt-3 h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full">
                  <div 
                    className={`h-2 rounded-full ${
                      lastPrediction.successRate >= 70 ? 'bg-green-500' :
                      lastPrediction.successRate >= 40 ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`} 
                    style={{ width: `${lastPrediction.successRate}%` }}
                  ></div>
                </div>
              </>
            ) : (
              <p className="text-sm text-slate-600 dark:text-slate-300">No recent case predictions found.</p>
            )}
          </CardContent>
          <CardFooter>
            <Link href="/success-predictor">
              <Button variant="link" className="p-0 h-auto text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300">
                Try Success Predictor <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
        
        {/* Daily Legal Tip */}
        <Card>
          <CardHeader className="flex flex-row justify-between items-start space-y-0 pb-2">
            <CardTitle className="text-lg">Daily Legal Tip</CardTitle>
            <BookOpen className="h-5 w-5 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Always read the fine print before signing any legal document. Small details can have significant implications on your rights and obligations.
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/legal-quiz">
              <Button variant="link" className="p-0 h-auto text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300">
                Test Your Knowledge <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
      
      {/* Quick Access Cards */}
      <h3 className="text-xl font-bold text-slate-800 dark:text-white mt-8 mb-4">Quick Access</h3>
      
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
              <CardTitle className="mb-2">Legal Chatbot</CardTitle>
              <CardDescription>Ask any legal question and get accurate advice based on Indian laws and regulations.</CardDescription>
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
              <CardTitle className="mb-2">Document Generator</CardTitle>
              <CardDescription>Create legally valid documents with customizable templates for various situations.</CardDescription>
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
              <CardTitle className="mb-2">Success Predictor</CardTitle>
              <CardDescription>Calculate your chances of winning a case based on key factors and historical data.</CardDescription>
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
              <CardTitle className="mb-2">Lawyer Recommendations</CardTitle>
              <CardDescription>Find the best lawyers in your area specialized in your type of case.</CardDescription>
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
              <CardTitle className="mb-2">Legal Quiz</CardTitle>
              <CardDescription>Test your legal knowledge with quizzes on various categories of law.</CardDescription>
            </CardContent>
          </Card>
        </Link>
      </div>
    </DashboardLayout>
  );
}
