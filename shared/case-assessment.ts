export const CASE_TYPES = ["civil", "criminal", "family", "property", "consumer"] as const;
export const DOCUMENTATION_QUALITIES = ["poor", "average", "excellent"] as const;
export const OPPOSITION_STRENGTHS = ["low", "medium", "high"] as const;
export const CASE_STAGES = ["not-filed", "pleadings", "evidence", "arguments", "judgment", "appeal", "unknown"] as const;
export const LIMITATION_STATUSES = ["within-time", "near-deadline", "expired", "unknown"] as const;
export const EVIDENCE_TYPES = ["documents", "digital", "oral", "expert", "medical", "financial", "physical", "other"] as const;

export type CaseType = (typeof CASE_TYPES)[number];
export type DocumentationQuality = (typeof DOCUMENTATION_QUALITIES)[number];
export type OppositionStrength = (typeof OPPOSITION_STRENGTHS)[number];
export type CaseStage = (typeof CASE_STAGES)[number];
export type LimitationStatus = (typeof LIMITATION_STATUSES)[number];
export type EvidenceType = (typeof EVIDENCE_TYPES)[number];

export const CASE_ASSESSMENT_CONCLUSIONS = [
  "insufficient-information",
  "needs-stronger-evidence",
  "risks-need-attention",
  "favourable-indicators",
] as const;
export type CaseAssessmentConclusion = (typeof CASE_ASSESSMENT_CONCLUSIONS)[number];

export type CaseAssessmentInput = {
  caseType: CaseType;
  evidenceStrength: number;
  witnesses: number;
  documentationQuality: DocumentationQuality;
  oppositionStrength: OppositionStrength;
  caseDescription: string;
  legalSections: string;
  courtJurisdiction: string;
  currentStage: CaseStage;
  evidenceTypes: EvidenceType[];
  limitationStatus: LimitationStatus;
  reliefRequested: string;
};

export type AssessmentFeedbackCode =
  | "evidenceReportedStrong"
  | "witnessesReported"
  | "documentsReported"
  | "legalSectionsProvided"
  | "courtJurisdictionProvided"
  | "caseStageProvided"
  | "limitationReportedWithinTime"
  | "evidenceReportedWeak"
  | "documentationNeedsReview"
  | "oppositionReportedHigh"
  | "limitationNearDeadline"
  | "limitationReportedExpired"
  | "noEvidenceTypeSelected"
  | "missingCaseDescription"
  | "missingLegalSections"
  | "missingCourtJurisdiction"
  | "missingCurrentStage"
  | "missingEvidenceType"
  | "missingLimitationStatus"
  | "missingReliefRequested"
  | "organizeSupportingDocuments"
  | "identifySupportingEvidence"
  | "verifyLegalSections"
  | "confirmCourtJurisdiction"
  | "checkLimitationWithLawyer"
  | "clarifyRequestedRelief"
  | "consultQualifiedLawyer";

export type CaseAssessmentReview = {
  modelAvailable: false;
  conclusion: CaseAssessmentConclusion;
  documentedStrengths: AssessmentFeedbackCode[];
  itemsToReview: AssessmentFeedbackCode[];
  missingInformation: AssessmentFeedbackCode[];
  suggestedNextSteps: AssessmentFeedbackCode[];
};

export function getCaseAssessmentConclusion(input: CaseAssessmentInput): CaseAssessmentConclusion {
  if (
    input.caseDescription.length < 20
    || !input.courtJurisdiction
    || input.currentStage === "unknown"
    || input.limitationStatus === "unknown"
  ) {
    return "insufficient-information";
  }
  if (
    input.evidenceStrength <= 4
    || input.documentationQuality === "poor"
    || input.evidenceTypes.length === 0
  ) {
    return "needs-stronger-evidence";
  }
  if (
    input.limitationStatus === "near-deadline"
    || input.limitationStatus === "expired"
    || input.oppositionStrength === "high"
    || input.documentationQuality === "average"
    || input.evidenceStrength < 7
  ) {
    return "risks-need-attention";
  }
  return "favourable-indicators";
}

export const CASE_ASSESSMENT_DISCLAIMER =
  "AI-generated estimates are informational only and do not constitute legal advice or guarantee the outcome of a case. Actual legal outcomes depend on the facts, evidence, applicable law, judicial interpretation, and other circumstances. Consult a qualified lawyer for professional legal advice.";
