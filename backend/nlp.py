"""
NLP module for keyword extraction and symptom mapping.
Handles free-text analysis to extract symptom keywords.
"""

from typing import List, Set
import re


# Symptom keyword mappings for different languages
SYMPTOM_KEYWORDS = {
    'en': {
        'headache': ['headache', 'head pain', 'migraine', 'head ache'],
        'fever': ['fever', 'high temperature', 'elevated temp', 'feverish'],
        'cough': ['cough', 'coughing', 'persistent cough'],
        'nausea': ['nausea', 'nauseous', 'feel sick', 'vomiting', 'throwing up'],
        'fatigue': ['fatigue', 'tired', 'tiredness', 'exhausted', 'weakness'],
        'chest pain': ['chest pain', 'chest ache', 'heart pain'],
        'abdominal pain': ['abdominal pain', 'belly pain', 'stomach pain', 'cramping'],
        'bleeding': ['bleeding', 'heavy bleeding', 'blood', 'hemorrhage'],
        'discharge': ['discharge', 'unusual discharge'],
        'dizziness': ['dizziness', 'dizzy', 'vertigo'],
        'swelling': ['swelling', 'swollen', 'edema', 'puffiness'],
        'rash': ['rash', 'skin rash', 'hives'],
    },
    'hi': {
        'headache': ['सिरदर्द', 'सिर दर्द'],
        'fever': ['बुखार', 'तेज़ बुखार'],
        'cough': ['खांसी', 'खाँसी'],
        'nausea': ['मतली', 'उल्टी', 'उल्टियाँ'],
        'fatigue': ['थकान', 'कमजोरी'],
    },
    'ta': {
        'headache': ['தலைவலி', 'தலை வலி'],
        'fever': ['காய்ச்சல்', 'காய்ச்சல்'],
        'cough': ['இருமல்', 'இருமை'],
    },
    'bn': {
        'headache': ['মাথাব্যথা', 'মাথার ব্যথা'],
        'fever': ['জ্বর', 'জ্বর'],
        'cough': ['কাশি', 'কাশা'],
    }
}

# Pregnancy-related keywords
PREGNANCY_KEYWORDS = {
    'en': ['pregnant', 'pregnancy', 'expecting', 'expecting baby'],
    'hi': ['गर्भवती', 'प्रेगनेंसी'],
    'ta': ['கர்ப்பம்', 'கர்ப்பிணி'],
    'bn': ['গর্ভবতী', 'গর্ভাবস্থা'],
}


def normalize_text(text: str) -> str:
    """
    Normalize text for keyword matching.
    
    Args:
        text: Raw text input
    
    Returns:
        Normalized text (lowercase, minimal whitespace)
    """
    # Convert to lowercase
    text = text.lower()
    # Remove extra whitespace
    text = re.sub(r'\s+', ' ', text).strip()
    return text


def extract_keywords(
    text: str,
    language: str = 'en',
    symptom_keywords: dict = None
) -> Set[str]:
    """
    Extract symptom keywords from free text.
    
    Args:
        text: User's free text input
        language: Language code ('en', 'hi', 'ta', 'bn')
        symptom_keywords: Optional custom keyword mapping
    
    Returns:
        Set of identified symptom keywords
    """
    if not text:
        return set()
    
    normalized = normalize_text(text)
    keywords = symptom_keywords or SYMPTOM_KEYWORDS.get(language, {})
    
    identified = set()
    
    # Check each symptom's keywords
    for symptom, keyword_list in keywords.items():
        for keyword in keyword_list:
            if keyword in normalized:
                identified.add(symptom)
                break
    
    return identified


def detect_pregnancy_mention(text: str, language: str = 'en') -> bool:
    """
    Detect if pregnancy is mentioned in text.
    
    Args:
        text: User's text input
        language: Language code
    
    Returns:
        Boolean indicating pregnancy mention
    """
    if not text:
        return False
    
    normalized = normalize_text(text)
    keywords = PREGNANCY_KEYWORDS.get(language, [])
    
    for keyword in keywords:
        if keyword in normalized:
            return True
    
    return False


def merge_symptom_ids(
    selected_symptom_ids: List[str],
    extracted_keywords: Set[str],
    symptom_mapping: dict = None
) -> List[str]:
    """
    Merge selected symptom IDs with extracted keywords.
    
    Args:
        selected_symptom_ids: Symptom IDs from UI selection
        extracted_keywords: Symptom names from NLP extraction
        symptom_mapping: Mapping of keywords to symptom IDs
    
    Returns:
        Combined list of unique symptom identifiers
    """
    merged = set(selected_symptom_ids)
    
    # If we have a mapping, add matched keywords
    if symptom_mapping:
        for keyword in extracted_keywords:
            if keyword in symptom_mapping:
                merged.add(symptom_mapping[keyword])
    
    return list(merged)


def parse_user_input(
    free_text: str,
    language: str = 'en',
    is_pregnant_selected: bool = None
) -> dict:
    """
    Parse free text input and extract useful information.
    
    Args:
        free_text: User's free text notes
        language: Language code
        is_pregnant_selected: Already-selected pregnancy status
    
    Returns:
        Dictionary with extracted information
    """
    extracted = {
        'mentioned_pregnancy': detect_pregnancy_mention(free_text, language),
        'symptom_keywords': extract_keywords(free_text, language),
        'pregnancy_status': is_pregnant_selected or detect_pregnancy_mention(free_text, language)
    }
    
    return extracted
