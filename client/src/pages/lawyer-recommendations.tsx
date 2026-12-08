import { useMemo, useState } from "react";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { specializations } from "@/data/lawyerData";
import { ArrowUpRight, BrainCircuit, ExternalLink, Search } from "lucide-react";
import { useAppTranslation } from "@/lib/app-i18n";

type IssueAnalysis = {
  category: string;
  specificIssue: string;
  specializations: string[];
};

const DIRECTORY_URL = "https://ecourtsindia.com/advocate";
const BAR_COUNCILS = [
  "Bar Council of Uttar Pradesh",
  "Bar Council of Maharashtra & Goa",
  "Bar Council of Delhi",
  "Bihar State Bar Council",
  "Bar Council of Punjab & Haryana",
  "Bar Council of Rajasthan",
  "Bar Council of Madhya Pradesh",
  "Bar Council of West Bengal",
  "Bar Council of Karnataka",
  "Bar Council of Uttarakhand",
  "Bar Council of Gujarat",
  "Bar Council of Jammu & Kashmir",
  "Bar Council of Chhattisgarh",
  "Bar Council of Jharkhand",
  "Bar Council of Tamil Nadu & Puducherry",
  "The Bar Council of Assam, Nagaland, Mizoram, Arunachal Pradesh and Sikkim",
  "Bar Council of Tripura",
  "Bar Council of Orissa",
  "Bar Council of Andhra Pradesh",
  "Bar Council of Himachal Pradesh",
  "Bar Council of Telangana",
  "Bar Council of Kerala",
  "Bar Council of Manipur",
];
const NO_BAR_COUNCIL_FILTER = "all-bar-councils";

export default function LawyerRecommendations() {
  const t = useAppTranslation();
  const [legalProblem, setLegalProblem] = useState("");
  const [barCouncil, setBarCouncil] = useState(NO_BAR_COUNCIL_FILTER);
  const [selectedSpecialization, setSelectedSpecialization] = useState("");
  const [analysis, setAnalysis] = useState<IssueAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState("");

  const directoryUrl = useMemo(() => {
    const params = new URLSearchParams();
    const practiceArea = selectedSpecialization || analysis?.specializations[0];
    if (practiceArea) params.set("pa", practiceArea);
    if (barCouncil !== NO_BAR_COUNCIL_FILTER) params.set("state", barCouncil);
    const query = params.toString();
    return query ? `${DIRECTORY_URL}?${query}` : DIRECTORY_URL;
  }, [analysis, barCouncil, selectedSpecialization]);

  const detectIssue = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (legalProblem.trim().length < 10) {
      setError(t("legalIssueTooShort"));
      return;
    }

    setIsAnalyzing(true);
    setError("");
    setAnalysis(null);
    setSelectedSpecialization("");
    try {
      const response = await fetch("/api/lawyers/detect-issue", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problem: legalProblem.trim() }),
      });
      const payload = await response.json() as { message?: string; analysis?: IssueAnalysis };
      if (!response.ok) throw new Error(payload.message || "Issue detection failed.");
      if (!payload.analysis || !payload.analysis.category || payload.analysis.specializations.length === 0) {
        throw new Error("The issue detection service returned an incomplete result.");
      }
      setAnalysis(payload.analysis);
      setSelectedSpecialization(payload.analysis.specializations[0]);
    } catch (requestError) {
      console.error("Failed to detect legal issue for directory search", requestError);
      setError(requestError instanceof Error ? requestError.message : t("issueDetectionFailed"));
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <DashboardLayout title={t("lawyers")}>
      <div className="mx-auto max-w-4xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>{t("findRightLawyer")}</CardTitle>
            <CardDescription>{t("freeDirectoryDescription")}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={(event) => void detectIssue(event)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="legal-problem">{t("describeLegalIssue")}</Label>
                <Textarea
                  id="legal-problem"
                  value={legalProblem}
                  onChange={(event) => setLegalProblem(event.target.value)}
                  placeholder={t("legalIssuePlaceholder")}
                  rows={5}
                  maxLength={5000}
                  required
                />
                <p className="text-xs text-slate-500 dark:text-slate-400">{t("legalProblemPrivacyNote")}</p>
              </div>
              <Button type="submit" disabled={isAnalyzing}>
                <BrainCircuit className="mr-2 h-4 w-4" />
                {isAnalyzing ? t("detectingIssue") : t("detectIssue")}
              </Button>
            </form>
            {error && <p className="mt-4 text-sm text-red-600" role="alert">{error}</p>}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              {t("searchPublicDirectory")}
            </CardTitle>
            <CardDescription>{t("directorySearchDescription")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {analysis && (
              <div className="space-y-2" aria-live="polite">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{t("detectedLegalIssue")}</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">{analysis.category}</Badge>
                  <Badge variant="outline">{analysis.specificIssue}</Badge>
                </div>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="practice-area">{t("specialization")}</Label>
                <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
                  <SelectTrigger id="practice-area"><SelectValue placeholder={t("choosePracticeArea")} /></SelectTrigger>
                  <SelectContent>
                    {specializations.filter((item) => item !== "All Specializations").map((specialization) => (
                      <SelectItem key={specialization} value={specialization}>{specialization}</SelectItem>
                    ))}
                    {analysis?.specializations.filter((item) => !specializations.includes(item)).map((specialization) => (
                      <SelectItem key={specialization} value={specialization}>{specialization}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="bar-council">{t("stateBarCouncil")}</Label>
                <Select value={barCouncil} onValueChange={setBarCouncil}>
                  <SelectTrigger id="bar-council"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value={NO_BAR_COUNCIL_FILTER}>{t("allBarCouncils")}</SelectItem>
                    {BAR_COUNCILS.map((council) => (
                      <SelectItem key={council} value={council}>{council}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button asChild>
              <a href={directoryUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                {t("browseAdvocateDirectory")}
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </a>
            </Button>

            <p className="text-sm text-slate-500 dark:text-slate-400">{t("externalDirectoryNotice")}</p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
