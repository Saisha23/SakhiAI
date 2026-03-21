"""
Main triage engine module.
Orchestrates the analysis of symptoms and generates complete triage results.
"""

from typing import List, Dict, Optional
from scoring import calculate_score, classify_urgency, analyze_symptoms
from nlp import extract_keywords, parse_user_input
from rules import (
    find_matching_conditions,
    generate_explanation,
    get_recommendations,
    get_doctor_advice,
    get_preventive_screenings,
)


class TriageEngine:
    """
    Main engine for health symptom triage.
    Orchestrates scoring, condition mapping, and result generation.
    """
    
    def __init__(self):
        """Initialize the triage engine."""
        self.name = "SakhiAI Triage Engine"
        self.version = "1.0"
    
    def analyze(
        self,
        language: str,
        is_pregnant: Optional[bool],
        selected_symptoms: List[Dict],
        additional_notes: str = ""
    ) -> Dict:
        """
        Perform complete triage analysis.
        
        Args:
            language: Language code ('en', 'hi', 'ta', 'bn')
            is_pregnant: Pregnancy status (True/False/None)
            selected_symptoms: List of symptom dicts with 'name' and 'severity' keys
            additional_notes: Optional free text input from user
        
        Returns:
            Complete triage result as dictionary
        """
        # Step 1: Extract symptom components
        severities, red_count, symptom_names = analyze_symptoms(selected_symptoms)
        
        # Step 2: Parse free text and update pregnancy status if needed
        nlp_results = parse_user_input(additional_notes, language, is_pregnant)
        final_is_pregnant = nlp_results.get('pregnancy_status', False)
        
        # Step 3: Calculate score
        score = calculate_score(severities, final_is_pregnant, red_count)
        
        # Step 4: Classify urgency
        urgency = classify_urgency(score, red_count, final_is_pregnant)
        
        # Step 5: Find matching conditions
        matching_conditions = find_matching_conditions(symptom_names, final_is_pregnant)
        condition_names = list(matching_conditions.keys())[:3]  # Top 3 conditions
        
        # Step 6: Generate explanation
        explanation = generate_explanation(
            symptom_names,
            urgency,
            condition_names,
            final_is_pregnant
        )
        
        # Step 7: Get recommendations
        recommendations = get_recommendations(urgency, condition_names, final_is_pregnant)
        
        # Step 8: Get doctor advice
        doctor_advice = get_doctor_advice(urgency, final_is_pregnant)
        
        # Step 9: Get preventive screenings
        preventive_screenings = get_preventive_screenings(final_is_pregnant)
        
        # Build result
        result = {
            "urgency": urgency,
            "score": score,
            "summary": explanation,
            "why": self._generate_why_explanation(
                symptom_names,
                red_count,
                final_is_pregnant,
                score
            ),
            "recommendations": recommendations,
            "possible_conditions": [
                {
                    "name": condition,
                    "description": matching_conditions[condition]['description'],
                    "urgency": matching_conditions[condition]['urgency']
                }
                for condition in condition_names
            ],
            "when_to_see_doctor": doctor_advice,
            "preventive_screenings": preventive_screenings,
            "metadata": {
                "language": language,
                "is_pregnant": final_is_pregnant,
                "symptom_count": len(symptom_names),
                "red_symptom_count": red_count,
                "analysis_version": self.version
            }
        }
        
        return result
    
    def _generate_why_explanation(
        self,
        symptom_names: List[str],
        red_count: int,
        is_pregnant: bool,
        score: int
    ) -> str:
        """
        Generate detailed explanation of scoring logic.
        
        Args:
            symptom_names: List of symptoms
            red_count: Number of red (serious) symptoms
            is_pregnant: Pregnancy status
            score: Final calculated score
        
        Returns:
            Detailed explanation string
        """
        explanations = []
        
        if red_count > 0:
            explanations.append(
                f"You reported {red_count} serious symptom(s): {', '.join(symptom_names[:red_count])}. "
                "These are classified as high-priority and significantly increase urgency."
            )
        
        explanations.append(f"Your symptom score is {score} points.")
        
        if is_pregnant:
            explanations.append(
                "Pregnancy status adds +3 points due to increased risk for certain complications. "
                "Your symptoms are evaluated with extra caution during pregnancy."
            )
        
        if red_count >= 2:
            explanations.append(
                "Having 2 or more serious symptoms automatically triggers URGENT classification, "
                "regardless of total score."
            )
        else:
            if score >= 7:
                explanations.append(
                    f"Score of {score} (≥7) indicates URGENT level - requires immediate attention."
                )
            elif score >= 4:
                explanations.append(
                    f"Score of {score} (4-6) indicates MODERATE level - needs evaluation within 2-3 days."
                )
            else:
                explanations.append(
                    f"Score of {score} (≤3) indicates NORMAL level - monitor and consult if worsens."
                )
        
        return " ".join(explanations)


def create_triage_result(
    language: str,
    is_pregnant: Optional[bool],
    selected_symptoms: List[Dict],
    additional_notes: str = ""
) -> Dict:
    """
    Convenience function to perform triage analysis.
    
    Args:
        language: Language code
        is_pregnant: Pregnancy status
        selected_symptoms: List of symptoms
        additional_notes: Optional notes
    
    Returns:
        Triage result dictionary
    """
    engine = TriageEngine()
    return engine.analyze(language, is_pregnant, selected_symptoms, additional_notes)
