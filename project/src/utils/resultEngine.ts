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
    preventiveScreenings
  };
}
