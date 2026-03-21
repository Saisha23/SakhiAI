# SakhiAI - Integration Guide

This guide walks you through setting up and running the complete SakhiAI application with both the React frontend and Python FastAPI backend.

## Project Structure

```
SakhiAI/
├── project/                 # React/TypeScript frontend (Vite)
│   ├── src/
│   │   ├── App.tsx         # Main app component
│   │   ├── App.css         # Styling
│   │   ├── screens/        # Screen components
│   │   ├── utils/
│   │   │   ├── api.ts      # Backend API calls
│   │   │   └── resultEngine.ts
│   │   ├── data/           # Symptom & translation data
│   │   └── types.ts        # TypeScript types
│   └── package.json
│
└── backend/                # Python FastAPI backend
    ├── api.py             # FastAPI application
    ├── triage.py          # Triage orchestration
    ├── scoring.py         # Scoring algorithm
    ├── nlp.py             # NLP processing
    ├── rules.py           # Medical rules & conditions
    ├── requirements.txt   # Python dependencies
    └── README.md          # Backend documentation
```

## Quick Start

### 1. Start the Backend (Python FastAPI)

```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Run the FastAPI server
python api.py
```

The backend will start on `http://127.0.0.1:8000`

**Verify it's running:**
- Visit http://127.0.0.1:8000/docs for interactive API documentation
- You should see the `/analyze` endpoint with POST method

### 2. Start the Frontend (React + Vite)

In a new terminal:

```bash
cd project

# Install dependencies (if not already installed)
npm install

# Run development server
npm run dev
```

The frontend will start on `http://localhost:5173`

## How It Works

### Flow Diagram

```
User Input → Frontend Form Data
    ↓
API Call to Backend (/analyze endpoint)
    ↓
Backend Processing:
  - NLP: Extract symptoms from text
  - Scoring: Calculate risk score
  - Rules: Map to conditions
  - Reasoning: Generate explanations
    ↓
JSON Response with Results
    ↓
Frontend Display: 
  - Risk score & urgency level
  - Recommendations
  - Conditions
  - Doctor visit guidance
```

### Backend API Endpoint

**POST /analyze**

Request:
```json
{
  "language": "en",
  "is_pregnant": false,
  "symptoms": ["symptom_id_1", "symptom_id_2"],
  "text": "Additional notes from user"
}
```

Response:
```json
{
  "urgency": "urgent|moderate|normal",
  "score": 7,
  "summary": "Description of the analysis",
  "why": "Detailed explanation of findings",
  "recommendations": ["recommendation 1", "recommendation 2"],
  "possible_conditions": ["condition 1", "condition 2"],
  "when_to_see_doctor": "Guidance on when to seek medical care"
}
```

## Frontend Features

### Components

- **HomeScreen**: Language selection and app introduction
- **PregnancyCheckScreen**: Pregnancy status input
- **BodySelectionScreen**: Body area selection
- **SymptomSelectionScreen**: Symptom selection with free text input
- **ResultScreen**: Beautiful results display with backend integration

### Key Features

✅ **Real-time API Integration**: Calls backend `/analyze` endpoint  
✅ **Loading States**: Spinner while analyzing  
✅ **Error Handling**: User-friendly error messages  
✅ **Multi-language Support**: English, Hindi, Tamil, Bengali  
✅ **Report Download**: Save results as JSON  
✅ **Responsive Design**: Mobile-first, soft pink + lavender theme  
✅ **Smooth Animations**: Fade-in, slide-up, and color transitions  

### UI Design System

**Colors:**
- Primary: #E91E63 (Pink)
- Secondary: #9C27B0 (Purple)
- Success: #10B981 (Green)
- Warning: #F59E0B (Amber)
- Error: #DC2626 (Red)
- Background: Soft gradient (#FFF5F7 to #F3E5F5)

**Typography:**
- Headings: Bold, 28-36px
- Body: Regular, 14-16px
- Line height: 1.6

**Components:**
- Rounded cards (border-radius: 16-20px)
- Soft shadows (0 4px 12px rgba...)
- Smooth transitions (0.2-0.3s ease)

## Development Guide

### Adding New Features

#### To add a new symptom:
1. Edit `/project/src/data/symptoms.ts`
2. Update backend symptom mapping in `backend/scoring.py`

#### To add a new condition rule:
1. Edit `backend/rules.py` in the `CONDITION_RULES` dictionary
2. Include symptoms, severity multiplier, and explanation

#### To modify the scoring algorithm:
1. Edit `backend/scoring.py`
2. Adjust symptom weights and urgency thresholds
3. Test with various symptom combinations

### Testing

**Frontend:**
```bash
cd project
npm run dev
# Test in browser
```

**Backend:**
```bash
cd backend
python api.py
# Visit http://127.0.0.1:8000/docs to test endpoints
```

## Troubleshooting

### "Failed to analyze symptoms" Error

**Problem**: Frontend shows error when clicking "Get Results"

**Solutions**:
1. Check backend is running on http://127.0.0.1:8000
2. Check browser console for detailed error (F12 → Console)
3. Verify `project/src/utils/api.ts` has correct API_BASE_URL
4. Ensure backend dependencies are installed

### Backend won't start

**Solutions**:
1. Ensure Python 3.8+ is installed: `python --version`
2. Create virtual environment: `python -m venv venv`
3. Activate: `source venv/bin/activate` (or `venv\Scripts\activate` on Windows)
4. Install dependencies: `pip install -r requirements.txt`

### CORS Issues

If you get CORS errors, the backend's CORS configuration is already set to allow localhost. Ensure:
1. Backend is running on `http://127.0.0.1:8000` (not `http://localhost:8000`)
2. Frontend API URL in `project/src/utils/api.ts` matches

## Deployment

### Frontend (Vercel)

```bash
cd project
npm run build
# Deploy the dist/ folder to Vercel
```

### Backend (Various Options)

**Option 1: Heroku**
```bash
cd backend
pip install gunicorn
# Push to Heroku with Procfile
```

**Option 2: AWS Lambda**
- Use serverless framework
- Set CORS headers appropriately

**Option 3: Docker**
```dockerfile
FROM python:3.11
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["python", "api.py"]
```

## Performance Notes

- **API Response Time**: ~100-200ms on typical input
- **Frontend Load**: ~2-3s for initial load
- **Mobile Optimized**: Responsive design, touch-friendly buttons

## Security Considerations

- All medical data is processed server-side
- No user data is stored (stateless design)
- Input validation on both frontend and backend
- CORS properly configured for production

## Contributing

When adding new features:
1. Maintain backward compatibility
2. Update both frontend and backend
3. Add appropriate translations for new UI text
4. Test on mobile devices (use DevTools)
5. Update this guide if adding new features

## Support

For issues or questions:
1. Check this guide first
2. Review backend README.md for backend-specific details
3. Check browser console (F12) for error messages
4. Verify both frontend and backend are running

---

**Version**: 1.0  
**Last Updated**: 2024  
**Status**: Production Ready
