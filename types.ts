export type DegreeLevel = 'Undergraduate' | 'Postgraduate';
export type Residency = 'In-State' | 'Out-of-State';
export type Term = 'Fall' | 'Spring' | 'Summer' | 'Winter';
export type StudyMode = 'In-Person' | 'Online';

export interface UserInput {
  id: string;
  degreeLevel: DegreeLevel;
  universityName: string;
  residency: Residency;
  programName: string;
  major?: string;
  minor?: string;
  term: Term;
  year: string;
  studyMode: StudyMode;
}

export interface FeeResult {
  inputId: string;
  officialName: string; // Corrected full name
  tuition: number;
  mandatoryFees: number;
  housing: number;
  food: number;
  books: number;
  other: number; // Transport + Personal
  totalAnnualCost: number;
  currency: string;
  breakdown: string;
  sources: string[];
  lastUpdated?: string;
}

export interface ProcessingStatus {
  [key: string]: 'idle' | 'loading' | 'success' | 'error';
}