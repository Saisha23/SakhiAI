export type Language = 'en' | 'hi' | 'ta' | 'bn';

export type BodyPart = 'head' | 'chest' | 'abdomen' | 'pelvis' | 'legs' | 'skin';

export type Severity = 'serious' | 'moderate' | 'mild';

export interface Symptom {
  id: string;
  name: string;
  severity: Severity;
}

export interface BodyArea {
  id: BodyPart;
  name: string;
  symptoms: Symptom[];
}

export interface UserInput {
  language: Language;
  isPregnant: boolean | null;
  selectedBodyPart: BodyPart | null;
  selectedSymptoms: string[];
  additionalNotes: string;
}

export interface Result {
  urgency: 'urgent' | 'attention' | 'normal';
  explanation: string;
  recommendations: string[];
  doctorAdvice: string;
  preventiveScreenings: string[];
  riskScore: number; // 0-100 risk score
  conditionTags: string[]; // Tags describing the condition
  hasPregnancyAlert: boolean; // Whether pregnancy alert applies
}
