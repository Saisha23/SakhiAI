# SakhiAI Triage Backend

A deterministic, explainable health symptom triage system for women. This backend provides a REST API for analyzing symptoms and returning urgency levels, possible conditions, and recommendations.

## Features

✅ **Deterministic Scoring System**
- Red (serious) = 3 points
- Yellow (moderate) = 2 points  
- Green (mild) = 1 point
- Pregnancy adds +3 risk weight
- 2+ red symptoms → force URGENT

✅ **Red Flag Detection**
- Automatic escalation for serious symptom combinations
- Pregnancy-specific risk factors

✅ **Condition Mapping**
- Rule-based condition matching
- 10+ medical conditions mapped
- Explainable reasoning

✅ **NLP Support**
- Free text keyword extraction
- Pregnancy mention detection
- Multi-language support (English, Hindi, Tamil, Bengali)

✅ **Explainability**
- Detailed scoring breakdowns
- Clear recommendations
- Doctor visit guidance
- Preventive screening advice

## Project Structure

```
backend/
├── api.py           # FastAPI application and endpoints
├── triage.py        # Main triage engine orchestration
├── scoring.py       # Point-based scoring algorithm
├── rules.py         # Condition mapping and explanations
├── nlp.py          # Keyword extraction and NLP
├── requirements.txt # Python dependencies
└── README.md        # This file
```

## Installation

1. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the server:**
   ```bash
   python api.py
   ```

   Or use uvicorn directly:
   ```bash
   uvicorn api:app --reload --host 0.0.0.0 --port 8000
   ```

3. **Access the API:**
   - Interactive docs: http://localhost:8000/docs
   - ReDoc: http://localhost:8000/redoc
   - API root: http://localhost:8000/

## API Usage

### Analyze Symptoms

**Endpoint:** `POST /analyze`

**Request:**
```json
{
  "language": "en",
  "is_pregnant": false,
  "selected_symptoms": [
    {
      "name": "Severe headache",
      "severity": "serious"
    },
    {
      "name": "Vision problems",
      "severity": "serious"
    }
  ],
  "additional_notes": "Started suddenly this morning"
}
```

**Response:**
```json
{
  "urgency": "urgent",
  "score": 7,
  "summary": "The combination of severe headache, vision problems requires immediate medical attention...",
  "why": "You reported 2 serious symptoms. Having 2 or more serious symptoms automatically triggers URGENT classification...",
  "recommendations": [
    "Go to the nearest emergency room or hospital immediately",
    "Do not delay seeking medical care",
    "Have someone accompany you if possible",
    "Bring any medications you are currently taking"
  ],
  "possible_conditions": [
    {
      "name": "hypertension",
      "description": "Dangerously high blood pressure",
      "urgency": "urgent"
    },
    {
      "name": "stroke_risk",
      "description": "Signs of potential stroke",
      "urgency": "urgent"
    }
  ],
  "when_to_see_doctor": "Seek immediate emergency care. Call emergency services or go to the nearest ER.",
  "preventive_screenings": [
    "Annual health check-up with blood work",
    "Blood pressure monitoring",
    "Cholesterol screening",
    "Diabetes screening (fasting glucose)",
    "Thyroid function tests",
    "Breast self-examination monthly",
    "Pap smear every 3 years (ages 21-65)",
    "Mammogram (recommended for ages 40+)"
  ]
}
```

## Scoring System Details

### Base Scoring
Each symptom contributes points based on severity:
- **Serious (Red):** 3 points
- **Moderate (Yellow):** 2 points
- **Mild (Green):** 1 point

### Modifiers
- **Pregnant:** +3 points to base score
- **2+ Red Symptoms:** Force URGENT classification

### Classification
- **Score ≤ 3:** NORMAL - Monitor, consult if worsens
- **Score 4-6:** MODERATE - See doctor within 2-3 days
- **Score ≥ 7:** URGENT - Seek immediate care
- **2+ Red Symptoms:** URGENT - Regardless of score

## Condition Mapping

The system maps symptoms to possible conditions:

**Pregnancy-Specific:**
- Preeclampsia
- Ectopic pregnancy
- Miscarriage

**General Conditions:**
- Hypertension
- Cardiac events
- Stroke risk
- Appendicitis
- UTI/Pyelonephritis
- Pelvic inflammatory disease
- Migraine
- Anemia
- Thyroid disorders

## NLP Features

### Language Support
- English (en)
- Hindi (hi)
- Tamil (ta)
- Bengali (bn)

### Keyword Extraction
Automatically extracts symptom keywords from free text:
```python
"I have a severe headache and feel very dizzy"
→ Extracts: ["headache", "dizziness"]
```

### Pregnancy Detection
Detects pregnancy mentions in multiple languages:
```python
"I'm pregnant and having severe pains"
→ Pregnancy status detected and flagged
```

## Code Organization

### `scoring.py`
- `calculate_score()` - Compute total points
- `classify_urgency()` - Determine urgency level
- `analyze_symptoms()` - Extract symptom components

### `nlp.py`
- `extract_keywords()` - Parse free text
- `detect_pregnancy_mention()` - Identify pregnancy
- `parse_user_input()` - Complete text analysis

### `rules.py`
- `find_matching_conditions()` - Map to medical conditions
- `generate_explanation()` - Create summaries
- `get_recommendations()` - Generate action items
- `get_doctor_advice()` - Medical guidance

### `triage.py`
- `TriageEngine` - Main orchestration class
- `create_triage_result()` - Convenience function

### `api.py`
- FastAPI app setup
- Request/response models
- `/analyze` endpoint
- Error handling

## Example Usage

### Python Client
```python
import requests

response = requests.post(
    "http://localhost:8000/analyze",
    json={
        "language": "en",
        "is_pregnant": True,
        "selected_symptoms": [
            {"name": "Severe headache", "severity": "serious"},
            {"name": "Swelling", "severity": "moderate"},
            {"name": "Nausea/Vomiting", "severity": "moderate"}
        ],
        "additional_notes": "Sudden onset, concerned about pregnancy complications"
    }
)

result = response.json()
print(f"Urgency: {result['urgency']}")
print(f"Score: {result['score']}")
print(f"Recommendations: {result['recommendations']}")
```

### cURL
```bash
curl -X POST http://localhost:8000/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "language": "en",
    "is_pregnant": false,
    "selected_symptoms": [
      {"name": "Chest pain", "severity": "serious"},
      {"name": "Breathing difficulty", "severity": "serious"}
    ]
  }'
```

## Testing

### Interactive Testing
Visit http://localhost:8000/docs for interactive API testing with Swagger UI.

### Health Check
```bash
curl http://localhost:8000/health
```

## Design Principles

✅ **Deterministic:** Same input always produces same output (no randomness)

✅ **Explainable:** Clear reasoning for every decision provided to users

✅ **Safe:** Conservative scoring favors higher urgency when uncertain

✅ **Modular:** Each component (scoring, NLP, rules) is independent

✅ **Extensible:** Easy to add new conditions, symptoms, or languages

## Future Enhancements

- [ ] Persistent result logging for epidemiology
- [ ] Machine learning for symptom importance weighting
- [ ] Integration with local clinic recommendations
- [ ] SMS/WhatsApp API for low-bandwidth access
- [ ] Offline JSON storage for connectivity issues
- [ ] Multi-condition interaction rules

## License

SakhiAI - Women's Health Initiative

## Support

For issues or questions, please refer to the main SakhiAI project repository.
