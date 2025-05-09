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
                        className={`flex p-3 border dark:border-slate-700 rounded-lg ${
                          reviewMode ? "cursor-default" : "cursor-pointer"
                        } bg-white dark:bg-slate-700/50 hover:border-primary-300 dark:hover:border-primary-700 peer-data-[state=checked]:bg-primary-50 dark:peer-data-[state=checked]:bg-primary-900/30 peer-data-[state=checked]:border-primary-500 dark:peer-data-[state=checked]:border-primary-500 ${borderColor}`}
                      >
                        <span className="text-sm text-slate-800 dark:text-white">{option.text}</span>
                      </Label>
                      {isSelected && !reviewMode && (
                        <div className="absolute top-3 right-3 text-primary-600 dark:text-primary-400">
                          <Check className="h-4 w-4" />
                        </div>
                      )}
                      {reviewMode && isCorrect && (
                        <div className="absolute top-3 right-3 text-green-600 dark:text-green-400">
                          <Check className="h-4 w-4" />
                        </div>
                      )}
                      {reviewMode && isSelected && !isCorrect && (
                        <div className="absolute top-3 right-3 text-red-600 dark:text-red-400">
                          <X className="h-4 w-4" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </RadioGroup>
              
              {reviewMode && currentQuestion.explanation && (
                <div className="mt-6 p-5 bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800 rounded-lg shadow-sm">
                  <div className="flex items-start">
                    <div className="bg-green-100 dark:bg-green-800/30 rounded-full p-1.5 mr-3 mt-0.5">
                      <Book className="h-4 w-4 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-green-800 dark:text-green-300 mb-2">Legal Explanation</h4>
                      <p className="text-sm text-green-700 dark:text-green-300 leading-relaxed">
                        {currentQuestion.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
            
            <CardFooter className="flex justify-between pt-4">
              <Button
                variant="outline"
                onClick={prevQuestion}
                disabled={currentQuestionIndex === 0}
              >
                <ArrowLeft className="h-4 w-4 mr-1" /> Previous
              </Button>
              
              <Button
                variant="default"
                onClick={nextQuestion}
                disabled={!answers[currentQuestion.id]}
              >
                {currentQuestionIndex === activeQuiz.questions.length - 1 ? "Finish" : "Next"} <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </CardFooter>
          </Card>
        )}
        
        {quizState === "results" && activeQuiz && (
          <Card>
            <CardHeader className="text-center pb-2">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary-100 dark:bg-primary-900/30 mb-4">
                <Award className="h-10 w-10 text-primary-600 dark:text-primary-400" />
              </div>
              
              <CardTitle className="text-xl">Quiz Complete!</CardTitle>
              <CardDescription>
                {activeQuiz.title} - {activeQuiz.description}
              </CardDescription>
              
              <div className="mt-4">
                <div className={`text-xl font-bold ${
                  score.percentage >= 80 ? "text-green-600 dark:text-green-400" :
                  score.percentage >= 60 ? "text-amber-600 dark:text-amber-400" :
                  "text-red-600 dark:text-red-400"
                }`}>
                  Your Score: {score.correct}/{score.total} ({score.percentage}%)
                </div>
                <p className="text-slate-600 dark:text-slate-400 mt-1">
                  {score.percentage >= 80 
                    ? "Excellent! You have a strong understanding of legal concepts." 
                    : score.percentage >= 60 
                    ? "Good job! You have a decent grasp of the legal fundamentals."
                    : "You might want to review some legal concepts and try again."}
                </p>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4 max-w-md mx-auto mb-6">
                <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Score Breakdown</h4>
                <div className="space-y-2">
                  {activeQuiz.questions.map((question, index) => {
                    const isCorrect = answers[question.id] === question.correctOption;
                    return (
                      <div key={question.id} className="flex justify-between items-center">
                        <span className="text-xs text-slate-600 dark:text-slate-400">Q{index + 1}: {question.question.substring(0, 30)}...</span>
                        <span className={`text-xs font-medium flex items-center ${
                          isCorrect 
                            ? "text-green-600 dark:text-green-400" 
                            : "text-red-600 dark:text-red-400"
                        }`}>
                          {isCorrect 
                            ? <><Check className="h-3 w-3 mr-1" /> Correct</> 
                            : <><X className="h-3 w-3 mr-1" /> Incorrect</>}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
                <Button 
                  className="bg-primary-600 hover:bg-primary-700 text-white font-medium" 
                  onClick={restartQuiz}
                  size="lg"
                >
                  Start New Quiz
                </Button>
                <Button 
                  variant="outline" 
                  className="border-amber-500 text-amber-600 hover:bg-amber-50 dark:border-amber-700 dark:text-amber-500 dark:hover:bg-amber-950/30 font-medium"
                  onClick={() => {
                    setQuizState("quiz");
                    setCurrentQuestionIndex(0);
                    setReviewMode(true);
                  }}
                  size="lg"
                >
                  <Award className="h-5 w-5 mr-2" />
                  Review Answers & Explanations
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
        
        {/* Learning Resources */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-md">Recommended Learning Resources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <Book className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="ml-4">
                  <h5 className="text-sm font-medium text-slate-800 dark:text-white">Indian Legal System Basics</h5>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">A comprehensive guide to understanding the structure of Indian legal system.</p>
                  <a href="#" className="text-xs text-primary-600 dark:text-primary-400 hover:underline mt-1 inline-block">Read Article</a>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                  <Video className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="ml-4">
                  <h5 className="text-sm font-medium text-slate-800 dark:text-white">Legal Terminology Explained</h5>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Video series covering essential legal terms and their applications.</p>
                  <a href="#" className="text-xs text-primary-600 dark:text-primary-400 hover:underline mt-1 inline-block">Watch Series</a>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                  <FileText className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div className="ml-4">
                  <h5 className="text-sm font-medium text-slate-800 dark:text-white">Court Structure in India</h5>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">PDF guide explaining the hierarchy and jurisdiction of courts in India.</p>
                  <a href="#" className="text-xs text-primary-600 dark:text-primary-400 hover:underline mt-1 inline-block">Download PDF</a>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
