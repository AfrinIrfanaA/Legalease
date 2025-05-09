import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatTime = (date: Date) => {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true
  }).format(date);
};

export const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);
};

export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
};

export const validateAadhar = (id: string) => {
  // Simple Aadhar validation - 12 digits
  return /^\d{12}$/.test(id);
};

export const validateVoterId = (id: string) => {
  // Simple Voter ID validation - starts with 2 letters followed by numbers
  return /^[A-Z]{2}\d+$/.test(id);
};

export function isValidID(type: string, id: string) {
  if (type === 'aadhar') {
    return validateAadhar(id);
  } else if (type === 'voter') {
    return validateVoterId(id);
  }
  return false;
}

export function generateInitials(name: string) {
  if (!name) return '';
  
  const nameParts = name.split(' ');
  if (nameParts.length === 1) {
    return nameParts[0].charAt(0).toUpperCase();
  }
  
  return (nameParts[0].charAt(0) + nameParts[nameParts.length - 1].charAt(0)).toUpperCase();
}

export function calculateScore(answers: Record<string, string>, correctAnswers: Record<string, string>) {
  let score = 0;
  for (const [questionId, answer] of Object.entries(answers)) {
    if (correctAnswers[questionId] === answer) {
      score++;
    }
  }
  return score;
}

export function calculateSuccessRate(
  caseType: string,
  evidenceStrength: number,
  witnesses: number,
  opposition: number,
  duration: number
): number {
  // Base success rate depending on case type
  const caseTypeScores: Record<string, number> = {
    'civil': 60,
    'criminal': 50,
    'family': 65,
    'property': 55,
    'consumer': 70,
  };
  
  // Default to civil if not found
  let baseScore = caseTypeScores[caseType] || 60;
  
  // Evidence strength: 1-10 scale, contributes up to 20%
  const evidenceScore = (evidenceStrength / 10) * 20;
  
  // Witnesses: Each witness adds 2% up to 10%
  const witnessScore = Math.min(witnesses * 2, 10);
  
  // Opposition: 1-10 scale, deducts up to 15%
  const oppositionScore = -((opposition / 10) * 15);
  
  // Duration: Longer cases have reduced success
  const durationScore = -(Math.min(duration, 5) * 2);
  
  // Calculate final score and ensure it's between 1-99%
  const finalScore = Math.min(Math.max(
    Math.round(baseScore + evidenceScore + witnessScore + oppositionScore + durationScore),
    1
  ), 99);
  
  return finalScore;
}
