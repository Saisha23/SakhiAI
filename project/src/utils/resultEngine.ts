import type { UserInput, Result } from '../types';
import { bodyAreas } from '../data/symptoms';

export function generateResult(input: UserInput): Result {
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
  const conditionTags = generateConditionTags(selectedArea, selectedSymptomObjects, urgency);

  // Check for pregnancy alert
  const hasPregnancyAlert = input.isPregnant && urgency !== 'normal';

  const symptomNames = selectedSymptomObjects.map(s => s.name).join(', ');

  const explanations = {
    urgent: `The symptoms you've reported (${symptomNames}) require immediate medical attention. These could indicate a serious condition that needs prompt evaluation by a healthcare provider.`,
    attention: `The symptoms you've described (${symptomNames}) should be evaluated by a doctor soon. While not immediately life-threatening, they require professional medical assessment.`,
    normal: `The symptoms you've mentioned (${symptomNames}) are generally mild. However, if they persist or worsen, please consult a healthcare provider.`
  };

  const recommendationsByUrgency = {
    urgent: [
      'Visit the nearest emergency room or hospital immediately',
      'Do not delay seeking medical care',
      'Have someone accompany you if possible',
      'Bring any medications you are currently taking'
    ],
    attention: [
      'Schedule an appointment with your doctor within 2-3 days',
      'Monitor your symptoms and note any changes',
      'Rest and stay hydrated',
      'Avoid strenuous activities until evaluated'
    ],
    normal: [
      'Get adequate rest and sleep (7-8 hours)',
      'Stay well hydrated (8-10 glasses of water daily)',
      'Eat a balanced, nutritious diet',
      'Practice stress management techniques',
      'Monitor symptoms and seek care if they worsen'
    ]
  };

  const doctorAdviceByUrgency = {
    urgent: 'Seek immediate medical care. Go to the emergency room or call emergency services.',
    attention: 'Book an appointment with your doctor within the next 2-3 days for evaluation.',
    normal: 'If symptoms persist for more than a week or worsen, consult your doctor.'
  };

  const preventiveScreenings = [
    'Annual health check-up and blood tests',
    'Breast self-examination monthly',
    'Pap smear every 3 years (for women 21-65)',
    'Mammogram (for women 40+)',
    'Blood pressure and diabetes screening',
    'Thyroid function test',
  ];

  if (input.isPregnant) {
    preventiveScreenings.unshift('Regular prenatal check-ups', 'Ultrasound scans as advised');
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

function generateConditionTags(area: typeof bodyAreas[0] | undefined, symptoms: typeof bodyAreas[0]['symptoms'], urgency: string): string[] {
  const tags: string[] = [];

  if (!area) return tags;

  // Add body area tag
  tags.push(`${area.name} related`);

  // Add urgency tag
  if (urgency === 'urgent') {
    tags.push('High Priority');
  } else if (urgency === 'attention') {
    tags.push('Moderate Priority');
  } else {
    tags.push('Low Priority');
  }

  // Add symptom severity tags
  if (symptoms.some(s => s.severity === 'serious')) {
    tags.push('Serious Symptoms');
  }
  if (symptoms.some(s => s.severity === 'moderate')) {
    tags.push('Moderate Symptoms');
  }

  return tags;
}
