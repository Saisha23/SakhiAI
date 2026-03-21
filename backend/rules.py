"""
Rules module for condition mapping and explainability.
Maps symptoms to possible medical conditions and generates explanations.
"""

from typing import List, Dict, Set


# Condition-symptom mappings
CONDITION_RULES = {
    'preeclampsia': {
        'symptoms': ['severe headache', 'vision problems', 'swelling', 'nausea/vomiting', 'pelvic pain'],
        'pregnancy_specific': True,
        'urgency': 'urgent',
        'description': 'High blood pressure and protein in urine during pregnancy'
    },
    'ectopic_pregnancy': {
        'symptoms': ['pelvic pain', 'heavy bleeding', 'severe abdominal pain'],
        'pregnancy_specific': True,
        'urgency': 'urgent',
        'description': 'Pregnancy developing outside the uterus'
    },
    'miscarriage': {
        'symptoms': ['heavy bleeding', 'pelvic pain', 'abdominal pain'],
        'pregnancy_specific': True,
        'urgency': 'urgent',
        'description': 'Loss of pregnancy before 20 weeks'
    },
    'hypertension': {
        'symptoms': ['severe headache', 'vision problems', 'dizziness'],
        'pregnancy_specific': False,
        'urgency': 'urgent',
        'description': 'Dangerously high blood pressure'
    },
    'cardiac_event': {
        'symptoms': ['chest pain', 'breathing difficulty', 'fatigue'],
        'pregnancy_specific': False,
        'urgency': 'urgent',
        'description': 'Potential heart-related emergency'
    },
    'stroke_risk': {
        'symptoms': ['severe headache', 'vision problems', 'numbness'],
        'pregnancy_specific': False,
        'urgency': 'urgent',
        'description': 'Signs of potential stroke'
    },
    'appendicitis': {
        'symptoms': ['severe abdominal pain', 'nausea/vomiting', 'bloating'],
        'pregnancy_specific': False,
        'urgency': 'urgent',
        'description': 'Inflammation of the appendix requiring surgery'
    },
    'utis_pyelonephritis': {
        'symptoms': ['painful urination', 'pelvic pain', 'fever'],
        'pregnancy_specific': False,
        'urgency': 'moderate',
        'description': 'Urinary tract or kidney infection'
    },
    'pelvic_inflammatory_disease': {
        'symptoms': ['pelvic pain', 'unusual discharge', 'fever'],
        'pregnancy_specific': False,
        'urgency': 'moderate',
        'description': 'Infection of reproductive organs'
    },
    'migraine': {
        'symptoms': ['severe headache', 'dizziness', 'vision problems'],
        'pregnancy_specific': False,
        'urgency': 'moderate',
        'description': 'Severe headache with associated symptoms'
    },
    'anemia': {
        'symptoms': ['fatigue', 'dizziness', 'pale complexion'],
        'pregnancy_specific': False,
        'urgency': 'moderate',
        'description': 'Low red blood cell count'
    },
    'thyroid_disorder': {
        'symptoms': ['fatigue', 'weight changes'],
        'pregnancy_specific': False,
        'urgency': 'moderate',
        'description': 'Thyroid gland dysfunction'
    },
}


def find_matching_conditions(
    symptom_names: List[str],
    is_pregnant: bool = False
) -> Dict[str, dict]:
    """
    Find conditions matching the reported symptoms.
    
    Args:
        symptom_names: List of symptom names
        is_pregnant: Whether patient is pregnant
    
    Returns:
        Dictionary of matching conditions with details
    """
    symptom_set = set(name.lower() for name in symptom_names)
    matches = {}
    
    for condition, rule in CONDITION_RULES.items():
        # Check if condition is pregnancy-specific when applicable
        if rule['pregnancy_specific'] and not is_pregnant:
            continue
        
        # Count matching symptoms
        condition_symptoms = set(s.lower() for s in rule['symptoms'])
        matched_count = len(symptom_set & condition_symptoms)
        
        # Include if at least 1 symptom matches
        if matched_count > 0:
            matches[condition] = {
                'description': rule['description'],
                'matched_symptoms': list(symptom_set & condition_symptoms),
                'urgency': rule['urgency'],
                'match_score': matched_count / len(condition_symptoms)  # Partial match ratio
            }
    
    # Sort by match score descending
    return dict(sorted(
        matches.items(),
        key=lambda x: x[1]['match_score'],
        reverse=True
    ))


def generate_explanation(
    symptom_names: List[str],
    urgency: str,
    possible_conditions: List[str],
    is_pregnant: bool = False
) -> str:
    """
    Generate human-readable explanation of triage result.
    
    Args:
        symptom_names: List of reported symptoms
        urgency: Urgency level (urgent/moderate/normal)
        possible_conditions: List of possible conditions
        is_pregnant: Whether patient is pregnant
    
    Returns:
        Explanation string
    """
    symptoms_str = ', '.join(symptom_names)
    
    if urgency == 'urgent':
        base = f"The combination of {symptoms_str} requires immediate medical attention. "
        if is_pregnant:
            base += "During pregnancy, these symptoms could indicate serious complications. "
        if possible_conditions:
            base += f"Possible conditions include {' or '.join(possible_conditions[:2])}. "
        base += "Seek emergency care immediately."
        
    elif urgency == 'moderate':
        base = f"Your symptoms ({symptoms_str}) should be evaluated by a healthcare provider soon. "
        if possible_conditions:
            base += f"They may be related to {possible_conditions[0]}. "
        base += "Schedule an appointment within 2-3 days."
        
    else:  # normal
        base = f"The symptoms you've reported ({symptoms_str}) are generally mild. "
        base += "However, monitor them closely. If they persist or worsen, consult a doctor."
    
    return base


def get_recommendations(
    urgency: str,
    possible_conditions: List[str],
    is_pregnant: bool = False
) -> List[str]:
    """
    Generate recommendations based on urgency and conditions.
    
    Args:
        urgency: Urgency level
        possible_conditions: Possible medical conditions
        is_pregnant: Whether patient is pregnant
    
    Returns:
        List of recommendation strings
    """
    recommendations = []
    
    if urgency == 'urgent':
        recommendations = [
            'Go to the nearest emergency room or hospital immediately',
            'Do not delay seeking medical care',
            'Have someone accompany you if possible',
            'Bring any medications you are currently taking',
        ]
        if is_pregnant:
            recommendations.insert(0, 'Inform the hospital that you are pregnant')
            
    elif urgency == 'moderate':
        recommendations = [
            'Schedule a doctor appointment within 2-3 days',
            'Keep a log of your symptoms and when they occur',
            'Rest and avoid strenuous activities',
            'Stay hydrated and eat nutritious meals',
            'Take over-the-counter pain relief if appropriate (consult pharmacist)',
        ]
        
    else:  # normal
        recommendations = [
            'Monitor your symptoms closely over the next week',
            'Get 7-8 hours of sleep daily',
            'Drink plenty of water (8-10 glasses)',
            'Eat a balanced diet with adequate nutrition',
            'Practice stress management (yoga, meditation, deep breathing)',
            'Consult a doctor if symptoms persist beyond a week',
        ]
    
    return recommendations


def get_doctor_advice(urgency: str, is_pregnant: bool = False) -> str:
    """
    Generate doctor-specific advice based on urgency.
    
    Args:
        urgency: Urgency level
        is_pregnant: Whether patient is pregnant
    
    Returns:
        Doctor advice string
    """
    if urgency == 'urgent':
        advice = 'Seek immediate emergency care. Call emergency services or go to the nearest ER.'
        if is_pregnant:
            advice += ' Inform providers of pregnancy status immediately.'
        return advice
        
    elif urgency == 'moderate':
        return 'Book a doctor appointment within 2-3 days for proper evaluation and testing.'
        
    else:
        return 'If symptoms persist for more than a week or worsen, consult your doctor for evaluation.'


def get_preventive_screenings(is_pregnant: bool = False) -> List[str]:
    """
    Get recommended preventive screenings.
    
    Args:
        is_pregnant: Whether patient is pregnant
    
    Returns:
        List of preventive screening recommendations
    """
    screenings = [
        'Annual health check-up with blood work',
        'Blood pressure monitoring',
        'Cholesterol screening',
        'Diabetes screening (fasting glucose)',
        'Thyroid function tests',
        'Breast self-examination monthly',
        'Pap smear every 3 years (ages 21-65)',
        'Mammogram (recommended for ages 40+)',
    ]
    
    if is_pregnant:
        screenings = [
            'Regular prenatal appointments (every 2-4 weeks initially)',
            'Ultrasound scans (first trimester and anatomy scan)',
            'Blood tests for infections and blood type',
            'Glucose tolerance test',
            'Group B Streptococcus test (around 35-37 weeks)',
        ] + screenings
    
    return screenings
