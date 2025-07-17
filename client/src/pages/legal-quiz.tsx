import { useState, useEffect } from "react";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { quizData, type QuizCategory, type QuizQuestion } from "@/data/quizData";
import { Award, Book, Video, FileText, Clock, ArrowLeft, ArrowRight, Check, X } from "lucide-react";

type QuizState = "category" | "quiz" | "results";

export default function LegalQuiz() {
  const [quizState, setQuizState] = useState<QuizState>("category");
  const [selectedCategory, setSelectedCategory] = useState<QuizCategory | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [quizStartTime, setQuizStartTime] = useState<Date | null>(null);
  const [timeRemaining, setTimeRemaining] = useState<number>(300); // 5 minutes in seconds
  const [quizEnded, setQuizEnded] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);

  // Timer for quiz
  useEffect(() => {
    if (quizState === "quiz" && !quizEnded && timeRemaining > 0) {
      const timer = setTimeout(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
      
      return () => clearTimeout(timer);
    } else if (timeRemaining === 0 && !quizEnded) {
      // Time's up, end quiz
      setQuizEnded(true);
      setQuizState("results");
    }
  }, [quizState, timeRemaining, quizEnded]);

  // Format time remaining as MM:SS
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Get active quiz data based on selected category
  const activeQuiz = selectedCategory ? quizData.find(q => q.category === selectedCategory) : null;
  
  // Get current question
  const currentQuestion = activeQuiz && activeQuiz.questions[currentQuestionIndex];
  
  // Calculate progress percentage
  const progressPercentage = activeQuiz ? ((currentQuestionIndex + 1) / activeQuiz.questions.length) * 100 : 0;

  // Start quiz with selected category
  const startQuiz = (category: QuizCategory) => {
    setSelectedCategory(category);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setQuizState("quiz");
    setQuizStartTime(new Date());
    setTimeRemaining(300); // Reset timer to 5 minutes
    setQuizEnded(false);
  };

  // Handle answer selection
  const selectAnswer = (questionId: string, optionId: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionId
    }));
  };

  // Move to next question
  const nextQuestion = () => {
    if (activeQuiz && currentQuestionIndex < activeQuiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // End of quiz
      setQuizState("results");
      setQuizEnded(true);
    }
  };

  // Move to previous question
  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  // Calculate quiz score
  const calculateScore = () => {
    if (!activeQuiz) return { correct: 0, total: 0, percentage: 0 };
    
    let correct = 0;
    activeQuiz.questions.forEach(question => {
      if (answers[question.id] === question.correctOption) {
        correct++;
      }
    });
    
    const total = activeQuiz.questions.length;
    const percentage = Math.round((correct / total) * 100);
    
    // Save score to localStorage for dashboard display
    localStorage.setItem("lawmate_quiz_score", `${correct}/${total}`);
    
    return { correct, total, percentage };
  };

  // Start a new quiz
  const restartQuiz = () => {
    setQuizState("category");
    setSelectedCategory(null);
    setCurrentQuestionIndex(0);
    setAnswers({});
  };

  // Get score and correctness information
  const score = calculateScore();
  
  return (
    <DashboardLayout title="Legal Quiz">
      <div className="max-w-3xl mx-auto">
        {quizState === "category" && (
          <Card>
            <CardHeader className="bg-primary-600 text-white rounded-t-xl">
              <CardTitle className="text-xl">Legal Knowledge Quiz</CardTitle>
              <CardDescription className="text-primary-100">Test your understanding of fundamental legal concepts</CardDescription>
              
              <div className="mt-4 flex flex-wrap gap-2">
                {quizData.map(quiz => (
                  <Button
                    key={quiz.category}
                    onClick={() => startQuiz(quiz.category)}
                    variant="ghost"
                    className="px-3 py-1 text-xs font-medium rounded-full bg-white/10 text-white hover:bg-white/20"
                  >
                    {quiz.title}
                  </Button>
                ))}
              </div>
            </CardHeader>
            
            <CardContent className="pt-6">
              <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Choose a Quiz Category</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="cursor-pointer hover:shadow-md transition-all" onClick={() => startQuiz("civil")}>
                  <CardContent className="p-4 flex items-start">
                    <div className="mr-4 w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                      <Book className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-800 dark:text-white">Civil Law</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Test your knowledge about contracts, property, torts, and other civil matters</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="cursor-pointer hover:shadow-md transition-all" onClick={() => startQuiz("criminal")}>
                  <CardContent className="p-4 flex items-start">
                    <div className="mr-4 w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                      <FileText className="h-6 w-6 text-red-600 dark:text-red-400" />
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-800 dark:text-white">Criminal Law</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Test your understanding of criminal offenses, procedures, and punishments</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="cursor-pointer hover:shadow-md transition-all" onClick={() => startQuiz("family")}>
                  <CardContent className="p-4 flex items-start">
                    <div className="mr-4 w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <Award className="h-6 w-6 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-800 dark:text-white">Family Law</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Test your knowledge about marriage, divorce, child custody, and related issues</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="cursor-pointer hover:shadow-md transition-all" onClick={() => startQuiz("consumer")}>
                  <CardContent className="p-4 flex items-start">
                    <div className="mr-4 w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                      <Award className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-800 dark:text-white">Consumer Law</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Test your understanding of consumer rights, protection mechanisms, and redressal</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        )}
        
        {quizState === "quiz" && activeQuiz && currentQuestion && (
          <Card>
            {/* Quiz Progress */}
            <CardHeader className="pb-0">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <span className="text-sm font-medium text-slate-800 dark:text-white">
                    Question {currentQuestionIndex + 1} of {activeQuiz.questions.length}
                  </span>
                  <div className="ml-4 w-32 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${progressPercentage}%` }}
                    ></div>
                  </div>
                </div>
                <div className="text-sm text-slate-500 dark:text-slate-400 flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {formatTime(timeRemaining)} remaining
                </div>
              </div>
              
              <CardTitle className="text-lg font-semibold text-slate-800 dark:text-white pt-4">
                {currentQuestion.question}
              </CardTitle>
            </CardHeader>
            
            <CardContent className="pt-4">
              {reviewMode && (
                <div className="mb-6 p-4 rounded-lg bg-amber-50 dark:bg-amber-900/20 border-l-4 border border-amber-500 dark:border-amber-600 flex items-start shadow-sm">
                  <Award className="h-5 w-5 text-amber-600 dark:text-amber-500 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold text-amber-800 dark:text-amber-300 mb-1">Review Mode Active</h4>
                    <p className="text-xs text-amber-700 dark:text-amber-400">
                      You're now reviewing your quiz answers. Correct answers are highlighted in <span className="font-medium text-green-600 dark:text-green-400">green</span>, and incorrect answers in <span className="font-medium text-red-600 dark:text-red-400">red</span>. Read the explanations to learn more about each question.
                    </p>
                    <p className="text-xs mt-2 flex items-center">
                      <Button 
                        variant="link" 
                        className="h-auto p-0 text-amber-700 dark:text-amber-400 font-medium hover:text-amber-800 dark:hover:text-amber-300"
                        onClick={() => setReviewMode(false)}
                      >
                        Exit Review Mode
                      </Button>
                    </p>
                  </div>
                </div>
              )}
              
              <RadioGroup
                value={answers[currentQuestion.id] || ""}
                onValueChange={(value) => !reviewMode && selectAnswer(currentQuestion.id, value)}
                className="space-y-3"
              >
                {currentQuestion.options.map((option) => {
                  const isSelected = answers[currentQuestion.id] === option.id;
                  const isCorrect = option.id === currentQuestion.correctOption;
                  
                  let borderColor = "";
                  if (reviewMode) {
                    if (isCorrect) {
                      borderColor = "border-green-500 dark:border-green-500";
                    } else if (isSelected && !isCorrect) {
                      borderColor = "border-red-500 dark:border-red-500";
                    }
                  }
                  
                  return (
                    <div key={option.id} className="relative">
                      <RadioGroupItem
                        value={option.id}
                        id={`option-${option.id}`}
                        className="peer sr-only"
                        disabled={reviewMode}
                      />
                      <Label
                        htmlFor={`option-${option.id}`}
                        className={cn(
                          "flex items-center rounded-lg border border-slate-200 dark:border-slate-700 p-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 peer-disabled:cursor-default peer-disabled:hover:bg-transparent dark:peer-disabled:hover:bg-transparent transition-all",
                          isSelected &&
                            "bg-slate-50 dark:bg-slate-800/50 border-primary-600 dark:border-primary-500 ring-1 ring-primary-600 dark:ring-primary-500",
                          borderColor,
                          "relative"
                        )}
                      >
                        <div className="flex w-full items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-primary dark:border-primary-400 text-xs font-medium">
                              {option.id.toUpperCase()}
                            </div>
                            <div className="text-sm font-medium text-slate-800 dark:text-slate-100">
                              {option.text}
                            </div>
                          </div>
                          
                          {reviewMode && (
                            <div className="ml-3">
                              {isCorrect ? (
                                <Check className="h-5 w-5 text-green-600 dark:text-green-500" />
                              ) : isSelected ? (
                                <X className="h-5 w-5 text-red-600 dark:text-red-500" />
                              ) : null}
                            </div>
                          )}
                        </div>
                      </Label>
                    </div>
                  );
                })}
              </RadioGroup>
              
              {/* Explanation in review mode */}
              {reviewMode && (
                <div className="mt-6 p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                  <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-2">Explanation:</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}
              
              {/* Navigation Buttons - THIS IS THE FIX */}
              <div className="mt-6 flex justify-between">
                {currentQuestionIndex > 0 && (
                  <Button
                    onClick={prevQuestion}
                    variant="outline"
                    className="flex items-center gap-1"
                  >
                    <ArrowLeft className="h-4 w-4" /> Previous
                  </Button>
                )}
                
                {/* Only show Next/Finish button if an answer is selected or in review mode */}
                {(answers[currentQuestion.id] || reviewMode) && (
                  <Button
                    onClick={nextQuestion}
                    className="ml-auto flex items-center gap-1 text-black" // Changed text color to black
                  >
                    {currentQuestionIndex < activeQuiz.questions.length - 1
                      ? "Next"
                      : "Finish"}{" "}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}
        
        {quizState === "results" && activeQuiz && (
          <Card>
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-xl">Quiz Results</CardTitle>
              <CardDescription>
                {activeQuiz.title} - {activeQuiz.description}
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <div className="flex flex-col items-center justify-center py-6">
                <div className="relative w-48 h-48 mb-4">
                  <div className="w-full h-full rounded-full flex items-center justify-center border-8 border-primary-100 dark:border-primary-900/30">
                    <div className="text-center">
                      <span className="block text-4xl font-bold text-primary-600 dark:text-primary-400">
                        {score.percentage}%
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 text-sm">
                        Score
                      </span>
                    </div>
                  </div>
                  
                  <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      strokeDasharray="251.2"
                      strokeDashoffset={251.2 - (251.2 * score.percentage) / 100}
                      className="text-primary-600 dark:text-primary-500 transform -rotate-90 origin-center"
                    />
                  </svg>
                </div>
                
                <div className="flex gap-8 mt-2">
                  <div className="text-center">
                    <span className="block text-xl font-semibold text-green-600 dark:text-green-500">
                      {score.correct}
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      Correct
                    </span>
                  </div>
                  
                  <div className="text-center">
                    <span className="block text-xl font-semibold text-red-600 dark:text-red-500">
                      {score.total - score.correct}
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      Wrong
                    </span>
                  </div>
                  
                  <div className="text-center">
                    <span className="block text-xl font-semibold text-slate-800 dark:text-white">
                      {score.total}
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      Total
                    </span>
                  </div>
                </div>
                
                <div className="mt-8 flex w-full max-w-md flex-wrap gap-4">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setReviewMode(true);
                      setQuizState("quiz");
                      setCurrentQuestionIndex(0);
                    }}
                  >
                    Review Answers
                  </Button>
                  
                  <Button 
                    className="flex-1 text-black" // Changed text color to black
                    onClick={restartQuiz}
                  >
                    Try Another Quiz
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}

// Helper function for conditional className merging
function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}