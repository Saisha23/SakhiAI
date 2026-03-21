"""
Scoring module for triage system.
Implements the point-based scoring algorithm for symptom severity assessment.
"""

from enum import Enum
from typing import List


class SeverityLevel(Enum):
    """Severity levels and their point values."""
    RED = 3      # serious/critical
    YELLOW = 2   # moderate
    GREEN = 1    # mild


class UrgencyLevel(Enum):
    """Urgency classification based on score."""
    NORMAL = "normal"
    MODERATE = "moderate"
    URGENT = "urgent"


def get_severity_points(severity: str) -> int:
    """
    Convert severity string to point value.
    
    Args:
        severity: One of 'serious', 'moderate', 'mild'
    
    Returns:
        Point value (3, 2, or 1)
    """
    severity_map = {
        'serious': SeverityLevel.RED.value,
        'moderate': SeverityLevel.YELLOW.value,
        'mild': SeverityLevel.GREEN.value,
    }
    return severity_map.get(severity.lower(), 1)


def calculate_score(
    symptom_severities: List[str],
    is_pregnant: bool = False,
    red_symptom_count: int = 0
) -> int:
    """
    Calculate total triage score.
    
    Scoring rules:
    - Each symptom gets points based on severity (red=3, yellow=2, green=1)
    - If pregnant: add +3 to base score
    - If 2+ red symptoms: forced URGENT regardless of score
    
    Args:
        symptom_severities: List of severity strings
        is_pregnant: Whether patient is pregnant
        red_symptom_count: Number of red (serious) symptoms
    
    Returns:
        Total score (int)
    """
    base_score = sum(get_severity_points(severity) for severity in symptom_severities)
    
    if is_pregnant:
        base_score += 3
    
    return base_score


def classify_urgency(
    score: int,
    red_symptom_count: int = 0,
    is_pregnant: bool = False
) -> str:
    """
    Classify urgency level based on score and rules.
    
    Classification rules:
    - 2+ red symptoms → URGENT (override)
    - score >= 7 → URGENT
    - score 4-6 → MODERATE
    - score <= 3 → NORMAL
    
    Args:
        score: Calculated symptom score
        red_symptom_count: Number of red (serious) symptoms
        is_pregnant: Whether patient is pregnant
    
    Returns:
        Urgency string: 'urgent', 'moderate', or 'normal'
    """
    # Red flag override: 2+ serious symptoms always urgent
    if red_symptom_count >= 2:
        return UrgencyLevel.URGENT.value
    
    # Score-based classification
    if score >= 7:
        return UrgencyLevel.URGENT.value
    elif score >= 4:
        return UrgencyLevel.MODERATE.value
    else:
        return UrgencyLevel.NORMAL.value


def analyze_symptoms(symptoms_data: List[dict]) -> tuple:
    """
    Analyze symptoms and extract scoring components.
    
    Args:
        symptoms_data: List of symptom dicts with 'severity' key
    
    Returns:
        Tuple of (severities_list, red_count, symptom_names)
    """
    severities = []
    red_count = 0
    names = []
    
    for symptom in symptoms_data:
        severity = symptom.get('severity', 'mild').lower()
        severities.append(severity)
        names.append(symptom.get('name', 'Unknown symptom'))
        
        if severity == 'serious':
            red_count += 1
    
    return severities, red_count, names
