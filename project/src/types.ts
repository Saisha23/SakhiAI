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

export type Urgency = 'urgent' | 'moderate' | 'normal';

export interface BackendResult {
  urgency: Urgency;
  score: number;
  summary: string;
  why: string;
  recommendations: string[];
  possible_conditions: string[];
  when_to_see_doctor: string;
}

export interface Result {
  urgency: Urgency;
  score: number;
  summary: string;
  why: string;
  recommendations: string[];
  possible_conditions: string[];
  when_to_see_doctor: string;
}
