import {
  CASE_STAGES,
  CASE_TYPES,
  DOCUMENTATION_QUALITIES,
  EVIDENCE_TYPES,
  LIMITATION_STATUSES,
  OPPOSITION_STRENGTHS,
  getCaseAssessmentConclusion,
  type CaseAssessmentInput,
  type CaseAssessmentReview,
  type EvidenceType,
} from "@shared/case-assessment";

type ValidationResult =
  | { valid: true; input: CaseAssessmentInput }
  | { valid: false; message: string };

function isOneOf<const T extends readonly string[]>(value: unknown, values: T): value is T[number] {
  return typeof value === "string" && (values as readonly string[]).includes(value);
}

export function validateCaseAssessmentInput(value: unknown): ValidationResult {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { valid: false, message: "Request body must be an object." };
  }
  const body = value as Record<string, unknown>;

  if (!isOneOf(body.caseType, CASE_TYPES)) {
    return { valid: false, message: "Choose a valid case type." };
  }
  if (!Number.isInteger(body.evidenceStrength) || Number(body.evidenceStrength) < 1 || Number(body.evidenceStrength) > 10) {
    return { valid: false, message: "Evidence strength must be a whole number from 1 to 10." };
  }
  if (!Number.isInteger(body.witnesses) || Number(body.witnesses) < 0 || Number(body.witnesses) > 1000) {
    return { valid: false, message: "Witness count must be a whole number from 0 to 1,000." };
  }
  if (!isOneOf(body.documentationQuality, DOCUMENTATION_QUALITIES)) {
    return { valid: false, message: "Choose a valid documentation quality." };
  }
  if (!isOneOf(body.oppositionStrength, OPPOSITION_STRENGTHS)) {
    return { valid: false, message: "Choose a valid opposition strength." };
  }
  if (!isOneOf(body.currentStage, CASE_STAGES)) {
    return { valid: false, message: "Choose a valid case stage." };
  }
  if (!isOneOf(body.limitationStatus, LIMITATION_STATUSES)) {
    return { valid: false, message: "Choose a valid limitation-period status." };
  }
  if (!Array.isArray(body.evidenceTypes) || body.evidenceTypes.length > EVIDENCE_TYPES.length
    || body.evidenceTypes.some((item) => !isOneOf(item, EVIDENCE_TYPES))) {
    return { valid: false, message: "Choose valid evidence types." };
  }

  const textFields = [
    ["caseDescription", 5000],
    ["legalSections", 1000],
    ["courtJurisdiction", 200],
    ["reliefRequested", 2000],
  ] as const;
  for (const [field, maxLength] of textFields) {
    if (typeof body[field] !== "string" || body[field].length > maxLength) {
      return { valid: false, message: `${field} must be text no longer than ${maxLength} characters.` };
    }
  }

  const input: CaseAssessmentInput = {
    caseType: body.caseType,
    evidenceStrength: Number(body.evidenceStrength),
    witnesses: Number(body.witnesses),
    documentationQuality: body.documentationQuality,
    oppositionStrength: body.oppositionStrength,
    caseDescription: (body.caseDescription as string).trim(),
    legalSections: (body.legalSections as string).trim(),
    courtJurisdiction: (body.courtJurisdiction as string).trim(),
    currentStage: body.currentStage,
    evidenceTypes: Array.from(new Set(body.evidenceTypes as EvidenceType[])),
    limitationStatus: body.limitationStatus,
    reliefRequested: (body.reliefRequested as string).trim(),
  };
  return { valid: true, input };
}

export function reviewCaseReadiness(input: CaseAssessmentInput): CaseAssessmentReview {
  const documentedStrengths: CaseAssessmentReview["documentedStrengths"] = [];
  const itemsToReview: CaseAssessmentReview["itemsToReview"] = [];
  const missingInformation: CaseAssessmentReview["missingInformation"] = [];
  const suggestedNextSteps: CaseAssessmentReview["suggestedNextSteps"] = [];

  if (input.evidenceStrength >= 7) documentedStrengths.push("evidenceReportedStrong");
  if (input.witnesses > 0) documentedStrengths.push("witnessesReported");
  if (input.documentationQuality === "excellent") documentedStrengths.push("documentsReported");
  if (input.limitationStatus === "within-time") documentedStrengths.push("limitationReportedWithinTime");

  if (input.evidenceStrength <= 4) itemsToReview.push("evidenceReportedWeak");
  if (input.documentationQuality === "poor") itemsToReview.push("documentationNeedsReview");
  if (input.oppositionStrength === "high") itemsToReview.push("oppositionReportedHigh");
  if (input.limitationStatus === "near-deadline") itemsToReview.push("limitationNearDeadline");
  if (input.limitationStatus === "expired") itemsToReview.push("limitationReportedExpired");
  if (input.evidenceTypes.length === 0) itemsToReview.push("noEvidenceTypeSelected");

  if (input.caseDescription.length < 20) missingInformation.push("missingCaseDescription");
  if (!input.legalSections) missingInformation.push("missingLegalSections");
  if (!input.courtJurisdiction) missingInformation.push("missingCourtJurisdiction");
  if (input.currentStage === "unknown") missingInformation.push("missingCurrentStage");
  if (input.evidenceTypes.length === 0) missingInformation.push("missingEvidenceType");
  if (input.limitationStatus === "unknown") missingInformation.push("missingLimitationStatus");
  if (!input.reliefRequested) missingInformation.push("missingReliefRequested");

  if (input.documentationQuality !== "excellent") suggestedNextSteps.push("organizeSupportingDocuments");
  if (input.evidenceTypes.length === 0 || input.evidenceStrength <= 4) suggestedNextSteps.push("identifySupportingEvidence");
  if (!input.legalSections) suggestedNextSteps.push("verifyLegalSections");
  if (!input.courtJurisdiction) suggestedNextSteps.push("confirmCourtJurisdiction");
  if (input.limitationStatus !== "within-time") suggestedNextSteps.push("checkLimitationWithLawyer");
  if (!input.reliefRequested) suggestedNextSteps.push("clarifyRequestedRelief");
  suggestedNextSteps.push("consultQualifiedLawyer");

  return {
    modelAvailable: false,
    conclusion: getCaseAssessmentConclusion(input),
    documentedStrengths,
    itemsToReview,
    missingInformation,
    suggestedNextSteps,
  };
}
