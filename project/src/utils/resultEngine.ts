import type { UserInput, Result, Language } from '../types';
import { bodyAreas } from '../data/symptoms';
import { translations } from '../data/translations';
import { getSymptomName } from '../data/symptomTranslations';

export function generateResult(input: UserInput, language: Language): Result {
  const t = translations[language];
  const selectedArea = bodyAreas.find(area => area.id === input.selectedBodyPart);
  const selectedSymptomObjects = selectedArea?.symptoms.filter(s =>
    input.selectedSymptoms.includes(s.id)
  ) || [];

  const hasSeriousSymptom = selectedSymptomObjects.some(s => s.severity === 'serious');
  const hasModerateSymptom = selectedSymptomObjects.some(s => s.severity === 'moderate');

  let urgency: 'urgent' | 'attention' | 'normal' = 'normal';
  if (hasSeriousSymptom) {
    urgency = 'urgent';
  } else if (hasModerateSymptom) {
    urgency = 'attention';
  }

  // Calculate risk score (0-100)
  const riskScore = calculateRiskScore(selectedSymptomObjects, input.isPregnant);

  // Generate condition tags
  const conditionTags = generateConditionTags(selectedArea, selectedSymptomObjects, urgency, language);

  // Check for pregnancy alert
  const hasPregnancyAlert = !!input.isPregnant && urgency !== 'normal';

  const symptomNames = selectedSymptomObjects.map(s => getSymptomName(s.id, language)).join(', ');

  const explanations = {
    urgent: `${t.urgentExplanation} (${symptomNames})`,
    attention: `${t.attentionExplanation} (${symptomNames})`,
    normal: `${t.normalExplanation} (${symptomNames})`
  };

  const recommendationsByUrgency = {
    urgent: t.urgentRecommendations,
    attention: t.attentionRecommendations,
    normal: t.normalRecommendations
  };

  const doctorAdviceByUrgency = {
    urgent: t.urgentDoctorAdvice,
    attention: t.attentionDoctorAdvice,
    normal: t.normalDoctorAdvice
  };

  const preventiveScreenings = t.generalScreenings
    .split(',')
    .map((item: string) => item.trim())
    .filter((item: string) => item.length > 0);

  if (input.isPregnant) {
    preventiveScreenings.unshift(
      ...t.pregnancyScreenings
        .split(',')
        .map((item: string) => item.trim())
        .filter((item: string) => item.length > 0)
    );
  }

  return {
    urgency,
    explanation: explanations[urgency],
    recommendations: recommendationsByUrgency[urgency],
    doctorAdvice: doctorAdviceByUrgency[urgency],
    preventiveScreenings,
    riskScore,
    conditionTags,
    hasPregnancyAlert
  };
}

function calculateRiskScore(symptoms: typeof bodyAreas[0]['symptoms'], isPregnant: boolean | null): number {
  let score = 0;

  // Base score from symptoms
  const seriousCount = symptoms.filter(s => s.severity === 'serious').length;
  const moderateCount = symptoms.filter(s => s.severity === 'moderate').length;

  score += seriousCount * 30;
  score += moderateCount * 15;

  // Add pregnancy factor
  if (isPregnant && seriousCount > 0) {
    score = Math.min(100, score + 15);
  }

  return Math.min(100, score);
}

function generateConditionTags(
  area: typeof bodyAreas[0] | undefined,
  symptoms: typeof bodyAreas[0]['symptoms'],
  urgency: string,
  language: Language
): string[] {
  const t = translations[language];
  const tags: string[] = [];

  if (!area) return tags;

  // Add body area tag
  tags.push(`${t[area.id as keyof typeof t] || area.name} ${t.relatedTagSuffix}`);

  // Add urgency tag
  if (urgency === 'urgent') {
    tags.push(t.highPriority);
  } else if (urgency === 'attention') {
    tags.push(t.moderatePriority);
  } else {
    tags.push(t.lowPriority);
  }

  // Add symptom severity tags
  if (symptoms.some(s => s.severity === 'serious')) {
    tags.push(t.seriousSymptomsTag);
  }
  if (symptoms.some(s => s.severity === 'moderate')) {
    tags.push(t.moderateSymptomsTag);
  }

  return tags;
}
