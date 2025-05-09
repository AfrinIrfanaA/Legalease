import { useState } from "react";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { calculateSuccessRate } from "@/lib/utils";
import { ArrowRight, ThumbsUp, Gavel, UserCheck, Clock, Save, Printer, BarChart2 } from "lucide-react";

type PredictionResult = {
  successRate: number;
  message: string;
  color: string;
  recommendations: Array<{
    title: string;
    description: string;
    icon: React.ReactNode;
  }>;
  factors: Array<{
    name: string;
    impact: "positive" | "neutral" | "negative";
    score: number;
  }>;
  timestamp: Date;
};

export default function SuccessPredictor() {
  const [caseType, setCaseType] = useState<string>("civil");
  const [evidenceStrength, setEvidenceStrength] = useState<number>(7);
  const [witnesses, setWitnesses] = useState<number>(2);
  const [documentationQuality, setDocumentationQuality] = useState<string>("average");
  const [oppositionStrength, setOppositionStrength] = useState<string>("medium");
  const [caseDuration, setCaseDuration] = useState<string>("1-2");
  
  const [result, setResult] = useState<PredictionResult | null>(null);

  const calculatePrediction = () => {
    // Map string values to numbers for calculation
    const oppositionValue = oppositionStrength === "low" ? 3 : oppositionStrength === "medium" ? 5 : 8;
    const durationValue = caseDuration === "less-than-1" ? 0.5 : 
                          caseDuration === "1-2" ? 1.5 :
                          caseDuration === "2-3" ? 2.5 : 4;
    
    // Calculate success rate
    const successRate = calculateSuccessRate(
      caseType,
      evidenceStrength,
      witnesses,
      oppositionValue,
      durationValue
    );
    
    // Determine message and color based on success rate
    let message, color;
    
    if (successRate >= 70) {
      message = "Good Chances of Success";
      color = "green";
    } else if (successRate >= 40) {
      message = "Moderate Chances of Success";
      color = "yellow";
    } else {
      message = "Challenging Case";
      color = "red";
    }
    
    // Prepare recommendations based on case specifics
    const recommendations = [];
    
    if (documentationQuality !== "excellent") {
      recommendations.push({
        title: "Strengthen Documentation",
        description: "Improving the quality and organization of your documentation could further increase your chances of success.",
        icon: <ThumbsUp className="h-5 w-5 text-green-600 dark:text-green-400" />,
      });
    }
    
    if (oppositionStrength === "medium" || oppositionStrength === "high") {
      recommendations.push({
        title: "Consider Mediation",
        description: "Given the strength of the opposition, exploring mediation might lead to a faster and more favorable resolution.",
        icon: <Gavel className="h-5 w-5 text-blue-600 dark:text-blue-400" />,
      });
    }
    
    if (successRate >= 40) {
      recommendations.push({
        title: "Expert Legal Counsel",
        description: `With a ${successRate}% predicted success rate, investing in experienced legal representation would be advisable.`,
        icon: <UserCheck className="h-5 w-5 text-amber-600 dark:text-amber-400" />,
      });
    }
    
    // Create factor analysis
    const factors = [
      {
        name: "Evidence Strength",
        impact: evidenceStrength >= 6 ? "positive" : evidenceStrength >= 4 ? "neutral" : "negative",
        score: (evidenceStrength / 10) * 100,
      },
      {
        name: "Witness Support",
        impact: witnesses >= 3 ? "positive" : witnesses >= 1 ? "neutral" : "negative",
        score: Math.min(witnesses * 20, 100),
      },
      {
        name: "Documentation Quality",
        impact: documentationQuality === "excellent" ? "positive" : documentationQuality === "average" ? "neutral" : "negative",
        score: documentationQuality === "excellent" ? 85 : documentationQuality === "average" ? 60 : 35,
      },
      {
        name: "Opposition Strength",
        impact: oppositionStrength === "low" ? "positive" : oppositionStrength === "medium" ? "neutral" : "negative",
        score: oppositionStrength === "low" ? 80 : oppositionStrength === "medium" ? 55 : 30,
      },
      {
        name: "Case Duration Impact",
        impact: caseDuration === "less-than-1" ? "positive" : caseDuration === "1-2" ? "neutral" : "negative",
        score: caseDuration === "less-than-1" ? 75 : caseDuration === "1-2" ? 50 : 35,
      },
    ];
    
    const prediction: PredictionResult = {
      successRate,
      message,
      color,
      recommendations,
      factors: factors as Array<{ name: string; impact: "positive" | "neutral" | "negative"; score: number }>,
      timestamp: new Date(),
    };
    
    setResult(prediction);
    
    // Save to localStorage for dashboard summary
    localStorage.setItem("lawmate_last_prediction", JSON.stringify({
      caseType: caseTypeLabels[caseType] || caseType,
      successRate,
      timestamp: new Date(),
    }));
  };

  const caseTypeLabels: Record<string, string> = {
    "civil": "Civil Case",
    "criminal": "Criminal Case",
    "family": "Family Law Case",
    "property": "Property Dispute",
    "consumer": "Consumer Complaint",
  };

  return (
    <DashboardLayout title="Success Rate Predictor">
      <div className="space-y-6">
        <Card className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Success Rate Predictor</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Calculate your chances of winning a case</p>
        </Card>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Input Form */}
          <div className="md:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Case Details</CardTitle>
                <CardDescription>Enter the specifics of your case</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="case-type">Case Type</Label>
                  <Select
                    onValueChange={(value) => setCaseType(value)}
                    defaultValue={caseType}
                  >
                    <SelectTrigger id="case-type">
                      <SelectValue placeholder="Select case type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="civil">Civil Case</SelectItem>
                      <SelectItem value="criminal">Criminal Case</SelectItem>
                      <SelectItem value="family">Family Law Case</SelectItem>
                      <SelectItem value="property">Property Dispute</SelectItem>
                      <SelectItem value="consumer">Consumer Complaint</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label>Strength of Evidence (1-10)</Label>
                  <div className="flex items-center mt-2">
                    <Slider
                      min={1}
                      max={10}
                      step={1}
                      value={[evidenceStrength]}
                      onValueChange={(value) => setEvidenceStrength(value[0])}
                      className="flex-1"
                    />
                    <span className="ml-2 w-8 text-center">{evidenceStrength}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-1">
                    <span>Weak</span>
                    <span>Strong</span>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="witnesses">Number of Witnesses</Label>
                  <Input
                    id="witnesses"
                    type="number"
                    min={0}
                    max={10}
                    value={witnesses}
                    onChange={(e) => setWitnesses(parseInt(e.target.value) || 0)}
                  />
                </div>
                
                <div>
                  <Label>Documentation Quality</Label>
                  <RadioGroup
                    value={documentationQuality}
                    onValueChange={setDocumentationQuality}
                    className="grid grid-cols-3 gap-2 mt-2"
                  >
                    <Label
                      htmlFor="doc-poor"
                      className={`flex items-center justify-center p-2 text-xs font-medium rounded-md border ${
                        documentationQuality === "poor"
                          ? "bg-primary-100 dark:bg-primary-900/30 border-primary-300 dark:border-primary-700 text-primary-700 dark:text-primary-400"
                          : "bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-300 border-transparent"
                      } cursor-pointer`}
                    >
                      <RadioGroupItem value="poor" id="doc-poor" className="sr-only" />
                      Poor
                    </Label>
                    <Label
                      htmlFor="doc-average"
                      className={`flex items-center justify-center p-2 text-xs font-medium rounded-md border ${
                        documentationQuality === "average"
                          ? "bg-primary-100 dark:bg-primary-900/30 border-primary-300 dark:border-primary-700 text-primary-700 dark:text-primary-400"
                          : "bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-300 border-transparent"
                      } cursor-pointer`}
                    >
                      <RadioGroupItem value="average" id="doc-average" className="sr-only" />
                      Average
                    </Label>
                    <Label
                      htmlFor="doc-excellent"
                      className={`flex items-center justify-center p-2 text-xs font-medium rounded-md border ${
                        documentationQuality === "excellent"
                          ? "bg-primary-100 dark:bg-primary-900/30 border-primary-300 dark:border-primary-700 text-primary-700 dark:text-primary-400"
                          : "bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-300 border-transparent"
                      } cursor-pointer`}
                    >
                      <RadioGroupItem value="excellent" id="doc-excellent" className="sr-only" />
                      Excellent
                    </Label>
                  </RadioGroup>
                </div>
                
                <div>
                  <Label>Opposition Strength</Label>
                  <RadioGroup
                    value={oppositionStrength}
                    onValueChange={setOppositionStrength}
                    className="grid grid-cols-3 gap-2 mt-2"
                  >
                    <Label
                      htmlFor="opp-low"
                      className={`flex items-center justify-center p-2 text-xs font-medium rounded-md border ${
                        oppositionStrength === "low"
                          ? "bg-primary-100 dark:bg-primary-900/30 border-primary-300 dark:border-primary-700 text-primary-700 dark:text-primary-400"
                          : "bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-300 border-transparent"
                      } cursor-pointer`}
                    >
                      <RadioGroupItem value="low" id="opp-low" className="sr-only" />
                      Low
                    </Label>
                    <Label
                      htmlFor="opp-medium"
                      className={`flex items-center justify-center p-2 text-xs font-medium rounded-md border ${
                        oppositionStrength === "medium"
                          ? "bg-primary-100 dark:bg-primary-900/30 border-primary-300 dark:border-primary-700 text-primary-700 dark:text-primary-400"
                          : "bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-300 border-transparent"
                      } cursor-pointer`}
                    >
                      <RadioGroupItem value="medium" id="opp-medium" className="sr-only" />
                      Medium
                    </Label>
                    <Label
                      htmlFor="opp-high"
                      className={`flex items-center justify-center p-2 text-xs font-medium rounded-md border ${
                        oppositionStrength === "high"
                          ? "bg-primary-100 dark:bg-primary-900/30 border-primary-300 dark:border-primary-700 text-primary-700 dark:text-primary-400"
                          : "bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-300 border-transparent"
                      } cursor-pointer`}
                    >
                      <RadioGroupItem value="high" id="opp-high" className="sr-only" />
                      High
                    </Label>
                  </RadioGroup>
                </div>
                
                <div>
                  <Label htmlFor="case-duration">Case Duration</Label>
                  <Select
                    onValueChange={(value) => setCaseDuration(value)}
                    defaultValue={caseDuration}
                  >
                    <SelectTrigger id="case-duration">
                      <SelectValue placeholder="Expected duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="less-than-1">Less than 1 year</SelectItem>
                      <SelectItem value="1-2">1-2 years</SelectItem>
                      <SelectItem value="2-3">2-3 years</SelectItem>
                      <SelectItem value="more-than-3">More than 3 years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Button
                  className="w-full mt-6 bg-primary-600 hover:bg-primary-700 text-white font-medium py-6 h-auto rounded-lg shadow-md hover:shadow-lg transition-all"
                  onClick={calculatePrediction}
                  size="lg"
                >
                  <BarChart2 className="h-5 w-5 mr-2" />
                  Predict Case Outcome
                </Button>
              </CardContent>
            </Card>
          </div>
          
          {/* Results Panel */}
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Prediction Results</CardTitle>
              </CardHeader>
              <CardContent>
                {result ? (
                  <div className="space-y-6">
                    {/* Success Rate Display */}
                    <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-5">
                      <div className="flex flex-col items-center">
                        <div className="relative w-48 h-48 mb-4">
                          <svg className="w-full h-full" viewBox="0 0 36 36">
                            <path
                              d="M18 2.0845a15.9155 15.9155 0 0 1 0 31.831 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke="#E2E8F0"
                              strokeWidth="3"
                              className="dark:stroke-slate-600"
                            />
                            <path
                              d="M18 2.0845a15.9155 15.9155 0 0 1 0 31.831 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke={
                                result.color === "green" ? "#10B981" :
                                result.color === "yellow" ? "#F59E0B" :
                                "#EF4444"
                              }
                              strokeWidth="3"
                              strokeDasharray={`${result.successRate}, 100`}
                              className={
                                result.color === "green" ? "dark:stroke-green-500" :
                                result.color === "yellow" ? "dark:stroke-yellow-500" :
                                "dark:stroke-red-500"
                              }
                            />
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className={`text-4xl font-bold ${
                              result.color === "green" ? "text-green-600 dark:text-green-500" :
                              result.color === "yellow" ? "text-yellow-600 dark:text-yellow-500" :
                              "text-red-600 dark:text-red-500"
                            }`}>
                              {result.successRate}%
                            </span>
                            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Success Rate</span>
                          </div>
                        </div>
                        <div className="text-center">
                          <h4 className={`text-xl font-semibold ${
                            result.color === "green" ? "text-green-600 dark:text-green-500" :
                            result.color === "yellow" ? "text-yellow-600 dark:text-yellow-500" :
                            "text-red-600 dark:text-red-500"
                          } mb-1`}>
                            {result.message}
                          </h4>
                          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md">
                            Based on your case details, {
                              result.successRate >= 70 
                                ? "you have a favorable chance of winning. The combination of good evidence and witness testimony strengthens your position."
                                : result.successRate >= 40
                                ? "you have moderate chances of success. Consider strengthening your case with additional evidence or expert testimony."
                                : "this case may be challenging. Consider exploring settlement options or strengthening your position significantly before proceeding."
                            }
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Factor Analysis */}
                    <div>
                      <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Factor Analysis</h4>
                      
                      <div className="space-y-3">
                        {result.factors.map((factor, index) => (
                          <div key={index}>
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{factor.name}</span>
                              <span className={`text-xs font-medium ${
                                factor.impact === "positive" ? "text-green-600 dark:text-green-400" :
                                factor.impact === "neutral" ? "text-yellow-600 dark:text-yellow-400" :
                                "text-red-600 dark:text-red-400"
                              }`}>
                                {factor.impact === "positive" ? "Strong Positive" :
                                 factor.impact === "neutral" ? "Neutral" :
                                 "Negative"}
                              </span>
                            </div>
                            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5">
                              <div className={`h-1.5 rounded-full ${
                                factor.impact === "positive" ? "bg-green-500" :
                                factor.impact === "neutral" ? "bg-yellow-500" :
                                "bg-red-500"
                              }`} style={{ width: `${factor.score}%` }}></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Recommendations */}
                    <div>
                      <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Recommendations</h4>
                      
                      <div className="space-y-3">
                        {result.recommendations.map((recommendation, index) => (
                          <div key={index} className="flex items-start">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                              {recommendation.icon}
                            </div>
                            <div className="ml-3">
                              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{recommendation.title}</p>
                              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{recommendation.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-6 flex justify-between">
                        <Button variant="outline" size="sm">
                          <Save className="h-4 w-4 mr-1" />
                          Save Analysis
                        </Button>
                        <Button variant="outline" size="sm">
                          <Printer className="h-4 w-4 mr-1" />
                          Print Report
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="rounded-full p-3 bg-slate-100 dark:bg-slate-700 mb-4">
                      <BarChart2 className="h-8 w-8 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300">No Prediction Yet</h3>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 max-w-sm">
                      Fill in the details of your case in the left panel and click "Predict Case Outcome" to get a prediction.
                    </p>
                    <Button 
                      variant="link" 
                      onClick={() => window.scrollTo({ 
                        top: 0, 
                        behavior: 'smooth' 
                      })}
                      className="mt-4"
                    >
                      Go to form <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
