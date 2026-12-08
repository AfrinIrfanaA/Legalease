import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Clock3, Download, Printer, Save, Trash2 } from "lucide-react";
import { jsPDF } from "jspdf";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useTheme } from "@/components/ThemeProvider";
import { translatePredictor, type PredictorMessageKey } from "@/lib/predictor-i18n";
import {
  CASE_ASSESSMENT_DISCLAIMER,
  CASE_ASSESSMENT_CONCLUSIONS,
  CASE_STAGES,
  CASE_TYPES,
  DOCUMENTATION_QUALITIES,
  EVIDENCE_TYPES,
  LIMITATION_STATUSES,
  OPPOSITION_STRENGTHS,
  getCaseAssessmentConclusion,
  type AssessmentFeedbackCode,
  type CaseAssessmentConclusion,
  type CaseAssessmentInput,
  type CaseAssessmentReview,
  type CaseStage,
  type CaseType,
  type DocumentationQuality,
  type EvidenceType,
  type LimitationStatus,
  type OppositionStrength,
} from "@shared/case-assessment";

const HISTORY_KEY = "lawmate_case_assessments";
const DATE_LOCALES = {
  english: "en-IN",
  hindi: "hi-IN",
  marathi: "mr-IN",
  tamil: "ta-IN",
  telugu: "te-IN",
} as const;
const FEEDBACK_KEYS: Record<AssessmentFeedbackCode, PredictorMessageKey> = {
  evidenceReportedStrong: "feedbackEvidenceReportedStrong",
  witnessesReported: "feedbackWitnessesReported",
  documentsReported: "feedbackDocumentsReported",
  legalSectionsProvided: "feedbackLegalSectionsProvided",
  courtJurisdictionProvided: "feedbackCourtJurisdictionProvided",
  caseStageProvided: "feedbackCaseStageProvided",
  limitationReportedWithinTime: "feedbackLimitationReportedWithinTime",
  evidenceReportedWeak: "feedbackEvidenceReportedWeak",
  documentationNeedsReview: "feedbackDocumentationNeedsReview",
  oppositionReportedHigh: "feedbackOppositionReportedHigh",
  limitationNearDeadline: "feedbackLimitationNearDeadline",
  limitationReportedExpired: "feedbackLimitationReportedExpired",
  noEvidenceTypeSelected: "feedbackNoEvidenceTypeSelected",
  missingCaseDescription: "feedbackMissingCaseDescription",
  missingLegalSections: "feedbackMissingLegalSections",
  missingCourtJurisdiction: "feedbackMissingCourtJurisdiction",
  missingCurrentStage: "feedbackMissingCurrentStage",
  missingEvidenceType: "feedbackMissingEvidenceType",
  missingLimitationStatus: "feedbackMissingLimitationStatus",
  missingReliefRequested: "feedbackMissingReliefRequested",
  organizeSupportingDocuments: "feedbackOrganizeSupportingDocuments",
  identifySupportingEvidence: "feedbackIdentifySupportingEvidence",
  verifyLegalSections: "feedbackVerifyLegalSections",
  confirmCourtJurisdiction: "feedbackConfirmCourtJurisdiction",
  checkLimitationWithLawyer: "feedbackCheckLimitationWithLawyer",
  clarifyRequestedRelief: "feedbackClarifyRequestedRelief",
  consultQualifiedLawyer: "feedbackConsultQualifiedLawyer",
};

const CASE_TYPE_KEYS: Record<CaseType, PredictorMessageKey> = {
  civil: "caseTypeCivil",
  criminal: "caseTypeCriminal",
  family: "caseTypeFamily",
  property: "caseTypeProperty",
  consumer: "caseTypeConsumer",
};
const STAGE_KEYS: Record<CaseStage, PredictorMessageKey> = {
  "not-filed": "stageNotFiled",
  pleadings: "stagePleadings",
  evidence: "stageEvidence",
  arguments: "stageArguments",
  judgment: "stageJudgment",
  appeal: "stageAppeal",
  unknown: "stageUnknown",
};
const DOCUMENTATION_KEYS: Record<DocumentationQuality, PredictorMessageKey> = {
  poor: "qualityPoor",
  average: "qualityAverage",
  excellent: "qualityExcellent",
};
const OPPOSITION_KEYS: Record<OppositionStrength, PredictorMessageKey> = {
  low: "oppositionLow",
  medium: "oppositionMedium",
  high: "oppositionHigh",
};
const LIMITATION_KEYS: Record<LimitationStatus, PredictorMessageKey> = {
  "within-time": "limitationWithinTime",
  "near-deadline": "limitationNearDeadline",
  expired: "limitationExpired",
  unknown: "limitationUnknown",
};
const EVIDENCE_TYPE_KEYS: Record<EvidenceType, PredictorMessageKey> = {
  documents: "evidenceDocuments",
  digital: "evidenceDigital",
  oral: "evidenceOral",
  expert: "evidenceExpert",
  medical: "evidenceMedical",
  financial: "evidenceFinancial",
  physical: "evidencePhysical",
  other: "evidenceOther",
};
const CONCLUSION_KEYS: Record<CaseAssessmentConclusion, PredictorMessageKey> = {
  "insufficient-information": "conclusionInsufficientInformation",
  "needs-stronger-evidence": "conclusionNeedsStrongerEvidence",
  "risks-need-attention": "conclusionRisksNeedAttention",
  "favourable-indicators": "conclusionFavourableIndicators",
};

type SavedAssessment = {
  id: string;
  savedAt: string;
  input: CaseAssessmentInput;
  review: CaseAssessmentReview;
};

function parseSavedAssessment(value: unknown): SavedAssessment | null {
  if (!value || typeof value !== "object") return null;
  const saved = value as Partial<SavedAssessment>;
  const input = saved.input as Partial<CaseAssessmentInput> | undefined;
  const review = saved.review as Partial<CaseAssessmentReview> | undefined;
  const feedbackCodesValid = (codes: unknown) =>
    Array.isArray(codes) && codes.every((code) => typeof code === "string" && Object.prototype.hasOwnProperty.call(FEEDBACK_KEYS, code));
  const isValid = typeof saved.id === "string"
    && typeof saved.savedAt === "string"
    && !!input
    && typeof input.caseType === "string"
    && (CASE_TYPES as readonly string[]).includes(input.caseType)
    && typeof input.documentationQuality === "string"
    && (DOCUMENTATION_QUALITIES as readonly string[]).includes(input.documentationQuality)
    && typeof input.oppositionStrength === "string"
    && (OPPOSITION_STRENGTHS as readonly string[]).includes(input.oppositionStrength)
    && typeof input.currentStage === "string"
    && (CASE_STAGES as readonly string[]).includes(input.currentStage)
    && typeof input.limitationStatus === "string"
    && (LIMITATION_STATUSES as readonly string[]).includes(input.limitationStatus)
    && typeof input.caseDescription === "string"
    && typeof input.legalSections === "string"
    && typeof input.courtJurisdiction === "string"
    && typeof input.reliefRequested === "string"
    && typeof input.evidenceStrength === "number"
    && input.evidenceStrength >= 1
    && input.evidenceStrength <= 10
    && typeof input.witnesses === "number"
    && input.witnesses >= 0
    && input.witnesses <= 1000
    && Array.isArray(input.evidenceTypes)
    && input.evidenceTypes.every((type) => typeof type === "string" && (EVIDENCE_TYPES as readonly string[]).includes(type))
    && !!review
    && review.modelAvailable === false
    && feedbackCodesValid(review.documentedStrengths)
    && feedbackCodesValid(review.itemsToReview)
    && feedbackCodesValid(review.missingInformation)
    && feedbackCodesValid(review.suggestedNextSteps);
  if (!isValid || !input || !review) return null;
  const conclusion = typeof review.conclusion === "string"
    && (CASE_ASSESSMENT_CONCLUSIONS as readonly string[]).includes(review.conclusion)
    ? review.conclusion as CaseAssessmentConclusion
    : getCaseAssessmentConclusion(input as CaseAssessmentInput);
  return {
    ...(saved as SavedAssessment),
    input: input as CaseAssessmentInput,
    review: { ...review, conclusion } as CaseAssessmentReview,
  };
}

const initialInput: CaseAssessmentInput = {
  caseType: "civil",
  evidenceStrength: 5,
  witnesses: 0,
  documentationQuality: "average",
  oppositionStrength: "medium",
  caseDescription: "",
  legalSections: "",
  courtJurisdiction: "",
  currentStage: "unknown",
  evidenceTypes: [],
  limitationStatus: "unknown",
  reliefRequested: "",
};

const fieldClass = "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100";

export default function SuccessPredictor() {
  const { language } = useTheme();
  const p = (key: PredictorMessageKey) => translatePredictor(language, key);
  const [input, setInput] = useState<CaseAssessmentInput>(initialInput);
  const [review, setReview] = useState<CaseAssessmentReview | null>(null);
  const [reviewedInput, setReviewedInput] = useState<CaseAssessmentInput | null>(null);
  const [history, setHistory] = useState<SavedAssessment[]>([]);
  const [selectedCompareIds, setSelectedCompareIds] = useState<string[]>([]);
  const [errorKey, setErrorKey] = useState<PredictorMessageKey | null>(null);
  const [historyErrorKey, setHistoryErrorKey] = useState<PredictorMessageKey | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(HISTORY_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (!Array.isArray(parsed)) throw new Error("Saved assessments must be a list.");
        const validHistory = parsed.map(parseSavedAssessment).filter((item): item is SavedAssessment => item !== null);
        setHistory(validHistory);
        if (validHistory.length !== parsed.length) setHistoryErrorKey("historyLoadFailed");
      }
    } catch (caught) {
      console.error("Could not load saved case assessments:", caught);
      setHistoryErrorKey("historyLoadFailed");
    }
  }, []);

  const setField = <K extends keyof CaseAssessmentInput>(key: K, value: CaseAssessmentInput[K]) => {
    setInput((current) => ({ ...current, [key]: value }));
  };

  const submitAssessment = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorKey(null);
    setReview(null);
    setReviewedInput(null);
    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const payload = await response.json() as {
        message?: string;
        assessment?: CaseAssessmentReview;
      };
      if (payload.assessment) {
        setReview(payload.assessment);
        setReviewedInput({ ...input, evidenceTypes: [...input.evidenceTypes] });
        setErrorKey(response.ok ? null : "modelUnavailableDescription");
        try {
          localStorage.setItem("lawmate_last_prediction", JSON.stringify({
            caseType: input.caseType,
            timestamp: new Date().toISOString(),
            assessmentOnly: true,
          }));
        } catch (storageError) {
          console.error("Could not update the dashboard's latest assessment:", storageError);
        }
        return;
      }
      throw new Error("assessmentRequestFailed");
    } catch (caught) {
      console.error("Case assessment request failed:", caught);
      setErrorKey("assessmentRequestFailed");
    } finally {
      setIsSubmitting(false);
    }
  };

  const persistHistory = (next: SavedAssessment[]) => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
      setHistory(next);
      setHistoryErrorKey(null);
    } catch (caught) {
      console.error("Could not save case assessments in this browser:", caught);
      setHistoryErrorKey("historySaveFailed");
    }
  };

  const saveAssessment = () => {
    if (!review || !reviewedInput) return;
    const saved: SavedAssessment = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      savedAt: new Date().toISOString(),
      input: reviewedInput,
      review,
    };
    persistHistory([saved, ...history]);
  };

  const deleteAssessment = (id: string) => {
    if (!window.confirm(p("confirmDeleteAssessment"))) return;
    const next = history.filter((item) => item.id !== id);
    persistHistory(next);
    setSelectedCompareIds((selected) => selected.filter((selectedId) => selectedId !== id));
  };

  const feedback = (codes: AssessmentFeedbackCode[]) => codes.length
    ? codes.map((code) => <li key={code}>{p(FEEDBACK_KEYS[code])}</li>)
    : <li>{p("noneIdentified")}</li>;

  const downloadReport = (assessmentInput: CaseAssessmentInput, assessmentReview: CaseAssessmentReview) => {
    const pdf = new jsPDF();
    const pageHeight = pdf.internal.pageSize.getHeight();
    let y = 18;
    const addLine = (text: string, bold = false) => {
      const lines = pdf.splitTextToSize(text, 180) as string[];
      pdf.setFont("helvetica", bold ? "bold" : "normal");
      for (const line of lines) {
        if (y > pageHeight - 16) {
          pdf.addPage();
          y = 18;
        }
        pdf.text(line, 14, y);
        y += 7;
      }
    };
    addLine(p("assessmentReportTitle"), true);
    addLine(new Date().toLocaleString(DATE_LOCALES[language]));
    addLine(p("modelUnavailableShort"), true);
    addLine(p("caseConclusionTitle"), true);
    addLine(p(CONCLUSION_KEYS[assessmentReview.conclusion]));
    addLine(p("conclusionCaveat"));
    addLine(`${p("caseTypeLabel")}: ${p(CASE_TYPE_KEYS[assessmentInput.caseType])}`);
    addLine(`${p("caseDescriptionLabel")}: ${assessmentInput.caseDescription || p("notProvided")}`);
    addLine(`${p("legalSectionsLabel")}: ${assessmentInput.legalSections || p("notProvided")}`);
    addLine(`${p("jurisdictionLabel")}: ${assessmentInput.courtJurisdiction || p("notProvided")}`);
    addLine(`${p("caseStageLabel")}: ${p(STAGE_KEYS[assessmentInput.currentStage])}`);
    addLine(`${p("evidenceStrengthLabel")}: ${assessmentInput.evidenceStrength}/10`);
    addLine(`${p("witnessesLabel")}: ${assessmentInput.witnesses}`);
    addLine(`${p("documentationQualityLabel")}: ${p(DOCUMENTATION_KEYS[assessmentInput.documentationQuality])}`);
    addLine(`${p("oppositionStrengthLabel")}: ${p(OPPOSITION_KEYS[assessmentInput.oppositionStrength])}`);
    addLine(`${p("evidenceTypesLabel")}: ${assessmentInput.evidenceTypes.map((type) => p(EVIDENCE_TYPE_KEYS[type])).join(", ") || p("notProvided")}`);
    addLine(`${p("limitationStatusLabel")}: ${p(LIMITATION_KEYS[assessmentInput.limitationStatus])}`);
    addLine(`${p("reliefRequestedLabel")}: ${assessmentInput.reliefRequested || p("notProvided")}`);
    addLine(p("documentedStrengths"), true);
    for (const code of assessmentReview.documentedStrengths) addLine(`- ${p(FEEDBACK_KEYS[code])}`);
    addLine(p("itemsToReview"), true);
    for (const code of assessmentReview.itemsToReview) addLine(`- ${p(FEEDBACK_KEYS[code])}`);
    addLine(p("missingInformation"), true);
    for (const code of assessmentReview.missingInformation) addLine(`- ${p(FEEDBACK_KEYS[code])}`);
    addLine(p("suggestedNextSteps"), true);
    for (const code of assessmentReview.suggestedNextSteps) addLine(`- ${p(FEEDBACK_KEYS[code])}`);
    addLine(CASE_ASSESSMENT_DISCLAIMER);
    pdf.save("case-readiness-assessment.pdf");
  };

  const comparedAssessments = selectedCompareIds
    .map((id) => history.find((item) => item.id === id))
    .filter((item): item is SavedAssessment => item !== undefined);

  return (
    <DashboardLayout title={p("assessmentReviewTitle")}>
      <div className="space-y-6">
        <Card className="border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/30">
          <CardContent className="flex gap-3 p-5 text-amber-950 dark:text-amber-100">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
            <div className="space-y-2">
              <p className="font-semibold">{p("modelUnavailableTitle")}</p>
              <p className="text-sm">{p("modelUnavailableDescription")}</p>
              <p className="text-sm">{CASE_ASSESSMENT_DISCLAIMER}</p>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <Card>
            <CardHeader>
              <CardTitle>{p("assessmentFormTitle")}</CardTitle>
              <CardDescription>{p("assessmentFormDescription")}</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-5" onSubmit={(event) => void submitAssessment(event)}>
                <div>
                  <label htmlFor="case-type" className="mb-1.5 block text-sm font-medium">{p("caseTypeLabel")}</label>
                  <select id="case-type" className={fieldClass} value={input.caseType} onChange={(event) => setField("caseType", event.target.value as CaseType)}>
                    {CASE_TYPES.map((value) => <option key={value} value={value}>{p(CASE_TYPE_KEYS[value])}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="case-description" className="mb-1.5 block text-sm font-medium">{p("caseDescriptionLabel")}</label>
                  <textarea id="case-description" className={fieldClass} rows={4} maxLength={5000} value={input.caseDescription} onChange={(event) => setField("caseDescription", event.target.value)} placeholder={p("caseDescriptionPlaceholder")} />
                </div>
                <div>
                  <label htmlFor="legal-sections" className="mb-1.5 block text-sm font-medium">{p("legalSectionsLabel")}</label>
                  <input id="legal-sections" className={fieldClass} maxLength={1000} value={input.legalSections} onChange={(event) => setField("legalSections", event.target.value)} placeholder={p("legalSectionsPlaceholder")} />
                </div>
                <div>
                  <label htmlFor="court-jurisdiction" className="mb-1.5 block text-sm font-medium">{p("jurisdictionLabel")}</label>
                  <input id="court-jurisdiction" className={fieldClass} maxLength={200} value={input.courtJurisdiction} onChange={(event) => setField("courtJurisdiction", event.target.value)} placeholder={p("jurisdictionPlaceholder")} />
                </div>
                <div>
                  <label htmlFor="case-stage" className="mb-1.5 block text-sm font-medium">{p("caseStageLabel")}</label>
                  <select id="case-stage" className={fieldClass} value={input.currentStage} onChange={(event) => setField("currentStage", event.target.value as CaseStage)}>
                    {CASE_STAGES.map((value) => <option key={value} value={value}>{p(STAGE_KEYS[value])}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="evidence-strength" className="mb-1.5 flex justify-between text-sm font-medium">
                    <span>{p("evidenceStrengthLabel")}</span><span>{input.evidenceStrength}/10</span>
                  </label>
                  <input id="evidence-strength" className="w-full accent-primary" type="range" min={1} max={10} value={input.evidenceStrength} onChange={(event) => setField("evidenceStrength", Number(event.target.value))} />
                  <p className="mt-1 text-xs text-slate-500">{p("selfReportedScaleNote")}</p>
                </div>
                <div>
                  <label htmlFor="witness-count" className="mb-1.5 block text-sm font-medium">{p("witnessesLabel")}</label>
                  <input id="witness-count" className={fieldClass} type="number" min={0} max={1000} step={1} value={input.witnesses} onChange={(event) => setField("witnesses", Number(event.target.value))} />
                </div>
                <div>
                  <label htmlFor="documentation-quality" className="mb-1.5 block text-sm font-medium">{p("documentationQualityLabel")}</label>
                  <select id="documentation-quality" className={fieldClass} value={input.documentationQuality} onChange={(event) => setField("documentationQuality", event.target.value as DocumentationQuality)}>
                    {DOCUMENTATION_QUALITIES.map((value) => <option key={value} value={value}>{p(DOCUMENTATION_KEYS[value])}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="opposition-strength" className="mb-1.5 block text-sm font-medium">{p("oppositionStrengthLabel")}</label>
                  <select id="opposition-strength" className={fieldClass} value={input.oppositionStrength} onChange={(event) => setField("oppositionStrength", event.target.value as OppositionStrength)}>
                    {OPPOSITION_STRENGTHS.map((value) => <option key={value} value={value}>{p(OPPOSITION_KEYS[value])}</option>)}
                  </select>
                </div>
                <fieldset>
                  <legend className="mb-2 text-sm font-medium">{p("evidenceTypesLabel")}</legend>
                  <div className="grid grid-cols-2 gap-2">
                    {EVIDENCE_TYPES.map((value) => (
                      <label key={value} className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={input.evidenceTypes.includes(value)}
                          onChange={(event) => setField("evidenceTypes", event.target.checked
                            ? [...input.evidenceTypes, value]
                            : input.evidenceTypes.filter((item) => item !== value))}
                        />
                        {p(EVIDENCE_TYPE_KEYS[value])}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div>
                  <label htmlFor="limitation-status" className="mb-1.5 block text-sm font-medium">{p("limitationStatusLabel")}</label>
                  <select id="limitation-status" className={fieldClass} value={input.limitationStatus} onChange={(event) => setField("limitationStatus", event.target.value as LimitationStatus)}>
                    {LIMITATION_STATUSES.map((value) => <option key={value} value={value}>{p(LIMITATION_KEYS[value])}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="relief-requested" className="mb-1.5 block text-sm font-medium">{p("reliefRequestedLabel")}</label>
                  <textarea id="relief-requested" className={fieldClass} rows={3} maxLength={2000} value={input.reliefRequested} onChange={(event) => setField("reliefRequested", event.target.value)} placeholder={p("reliefRequestedPlaceholder")} />
                </div>
                <Button className="w-full" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? p("reviewingAssessment") : p("reviewCaseReadiness")}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{p("durationEstimateTitle")}</CardTitle>
                <CardDescription className="flex gap-2">
                  <Clock3 className="mt-0.5 h-4 w-4 shrink-0" />
                  {p("durationEstimateUnavailable")}
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{p("assessmentReviewTitle")}</CardTitle>
                <CardDescription>{p("assessmentReviewDescription")}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {errorKey && <div role="alert" className="rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100">{p(errorKey)}</div>}
                {!review && !errorKey && <p className="text-sm text-slate-500">{p("assessmentReviewEmpty")}</p>}
                {review && reviewedInput && (
                  <>
                    <div className="rounded-md border border-primary/30 bg-primary/5 p-4">
                      <h3 className="text-sm font-semibold">{p("caseConclusionTitle")}</h3>
                      <p className="mt-1 text-lg font-bold">{p(CONCLUSION_KEYS[review.conclusion])}</p>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{p("conclusionCaveat")}</p>
                    </div>
                    <FeedbackList title={p("documentedStrengths")} items={review.documentedStrengths} feedback={feedback} />
                    <FeedbackList title={p("itemsToReview")} items={review.itemsToReview} feedback={feedback} />
                    <FeedbackList title={p("missingInformation")} items={review.missingInformation} feedback={feedback} />
                    <FeedbackList title={p("suggestedNextSteps")} items={review.suggestedNextSteps} feedback={feedback} />
                    <p className="flex items-start gap-2 text-xs text-slate-500">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      {p("reviewNotOutcome")}
                    </p>
                    <p className="text-xs text-slate-500">{p("privateBrowserStorageNote")}</p>
                    <div className="flex flex-wrap gap-2">
                      <Button type="button" onClick={saveAssessment}><Save className="mr-2 h-4 w-4" />{p("saveAssessment")}</Button>
                      <Button type="button" variant="outline" onClick={() => downloadReport(reviewedInput, review)}><Download className="mr-2 h-4 w-4" />{p("downloadReport")}</Button>
                      <Button type="button" variant="outline" onClick={() => window.print()}><Printer className="mr-2 h-4 w-4" />{p("printReport")}</Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{p("savedAssessmentsTitle")}</CardTitle>
            <CardDescription>{p("savedAssessmentsDescription")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {historyErrorKey && <p role="alert" className="text-sm text-red-600">{p(historyErrorKey)}</p>}
            {!history.length && <p className="text-sm text-slate-500">{p("noSavedAssessments")}</p>}
            {history.map((saved) => (
              <div key={saved.id} className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-medium">{p(CASE_TYPE_KEYS[saved.input.caseType])}</p>
                  <p className="text-sm text-slate-500">{new Date(saved.savedAt).toLocaleString(DATE_LOCALES[language])}</p>
                  <p className="mt-1 line-clamp-2 text-sm">{saved.input.caseDescription || p("caseDescriptionNotProvided")}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button type="button" variant="outline" size="sm" onClick={() => {
                    setInput(saved.input);
                    setReviewedInput(saved.input);
                    setReview(saved.review);
                    setErrorKey(null);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}>
                    {p("viewAssessment")}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={selectedCompareIds.length === 2 && !selectedCompareIds.includes(saved.id)}
                    onClick={() => setSelectedCompareIds((selected) => selected.includes(saved.id)
                      ? selected.filter((id) => id !== saved.id)
                      : [...selected, saved.id])}
                  >
                    {selectedCompareIds.includes(saved.id) ? p("stopComparing") : p("compareAssessment")}
                  </Button>
                  <Button type="button" variant="outline" size="sm" onClick={() => downloadReport(saved.input, saved.review)}><Download className="mr-1 h-4 w-4" />{p("downloadReport")}</Button>
                  <Button type="button" variant="destructive" size="sm" onClick={() => deleteAssessment(saved.id)}><Trash2 className="mr-1 h-4 w-4" />{p("deleteAssessment")}</Button>
                </div>
              </div>
            ))}
            {comparedAssessments.length === 2 && (
              <div className="overflow-x-auto pt-3">
                <h3 className="mb-3 font-semibold">{p("comparisonTitle")}</h3>
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead><tr className="border-b"><th className="p-2">{p("comparisonField")}</th><th className="p-2">{new Date(comparedAssessments[0].savedAt).toLocaleDateString(DATE_LOCALES[language])}</th><th className="p-2">{new Date(comparedAssessments[1].savedAt).toLocaleDateString(DATE_LOCALES[language])}</th></tr></thead>
                  <tbody>
                    <CompareRow label={p("caseConclusionTitle")} current={p(CONCLUSION_KEYS[comparedAssessments[0].review.conclusion])} saved={p(CONCLUSION_KEYS[comparedAssessments[1].review.conclusion])} />
                    <CompareRow label={p("caseTypeLabel")} current={p(CASE_TYPE_KEYS[comparedAssessments[0].input.caseType])} saved={p(CASE_TYPE_KEYS[comparedAssessments[1].input.caseType])} />
                    <CompareRow label={p("evidenceStrengthLabel")} current={`${comparedAssessments[0].input.evidenceStrength}/10`} saved={`${comparedAssessments[1].input.evidenceStrength}/10`} />
                    <CompareRow label={p("witnessesLabel")} current={String(comparedAssessments[0].input.witnesses)} saved={String(comparedAssessments[1].input.witnesses)} />
                    <CompareRow label={p("documentationQualityLabel")} current={p(DOCUMENTATION_KEYS[comparedAssessments[0].input.documentationQuality])} saved={p(DOCUMENTATION_KEYS[comparedAssessments[1].input.documentationQuality])} />
                    <CompareRow label={p("oppositionStrengthLabel")} current={p(OPPOSITION_KEYS[comparedAssessments[0].input.oppositionStrength])} saved={p(OPPOSITION_KEYS[comparedAssessments[1].input.oppositionStrength])} />
                    <CompareRow label={p("caseStageLabel")} current={p(STAGE_KEYS[comparedAssessments[0].input.currentStage])} saved={p(STAGE_KEYS[comparedAssessments[1].input.currentStage])} />
                    <CompareRow label={p("limitationStatusLabel")} current={p(LIMITATION_KEYS[comparedAssessments[0].input.limitationStatus])} saved={p(LIMITATION_KEYS[comparedAssessments[1].input.limitationStatus])} />
                    <CompareRow label={p("missingInformation")} current={comparedAssessments[0].review.missingInformation.map((code) => p(FEEDBACK_KEYS[code])).join("; ") || p("noneIdentified")} saved={comparedAssessments[1].review.missingInformation.map((code) => p(FEEDBACK_KEYS[code])).join("; ") || p("noneIdentified")} />
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

function FeedbackList({ title, items, feedback }: {
  title: string;
  items: AssessmentFeedbackCode[];
  feedback: (codes: AssessmentFeedbackCode[]) => React.ReactNode;
}) {
  return (
    <section>
      <h3 className="mb-1 font-semibold">{title}</h3>
      <ul className="list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">{feedback(items)}</ul>
    </section>
  );
}

function CompareRow({ label, current, saved }: { label: string; current: string; saved: string }) {
  return <tr className="border-b last:border-0"><th scope="row" className="p-2 font-medium">{label}</th><td className="p-2">{current}</td><td className="p-2">{saved}</td></tr>;
}
