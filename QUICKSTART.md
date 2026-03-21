# SakhiAI - Quick Start Guide

Get the complete SakhiAI app running in 5 minutes!

## Prerequisites

- **Python 3.8+** (check with `python --version`)
- **Node.js 16+** (check with `node --version`)
- **npm** or **yarn** (comes with Node.js)

## 🚀 Start Backend (Terminal 1)

```bash
cd backend
pip install -r requirements.txt
python api.py
```

**Expected Output:**
```
INFO:     Application startup complete
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
```

✅ Backend ready! Visit http://127.0.0.1:8000/docs to verify

## 🎨 Start Frontend (Terminal 2)

```bash
cd project
npm install
npm run dev
```

**Expected Output:**
```
  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

✅ Frontend ready! Open http://localhost:5173 in your browser

## 🧪 Test the App

1. **Home Screen**: Select a language (English, हिन्दी, தமிழ், বাংলা)
2. **Pregnancy Check**: Select Yes or No
3. **Body Part**: Pick a body area (Head, Chest, Abdomen, Pelvis, Legs, Skin)
4. **Symptoms**: Select 2-3 symptoms that apply
5. **Results**: 
   - 🔴 Red = Urgent Care Needed
   - 🟡 Yellow = Needs Attention
   - 🟢 Green = Normal Care
   - View risk score, recommendations, and conditions
   - Download report as JSON
   - Try again by clicking "Start Over"

## 📊 What You'll See

### Result Card Components

**Urgency Badge**
- Color-coded (Red/Yellow/Green)
- Risk score 0-10
- Smooth animations

**Summary & Why Section**
- Plain English explanation
- Detailed reasoning for the assessment

**Possible Conditions**
- Green tags with condition names
- Quick reference

**Recommendations**
- Bulleted list with checkmarks
- Actionable advice

**When to See Doctor**
- Red highlighted box
- Clear medical guidance

**Save Report**
- Download JSON file with full analysis
- Timestamp included

## 🐛 Troubleshooting

### "Failed to analyze symptoms"
```
1. Check backend is running: http://127.0.0.1:8000/docs
2. Open browser DevTools (F12) → Console tab
3. Look for red error message
4. Check terminal for backend error logs
```

### Backend won't start
```bash
# Create virtual environment
python -m venv venv

# Activate it
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Try again
python api.py
```

### Frontend shows blank page
```
1. Check browser console (F12)
2. Verify http://localhost:5173 is correct URL
3. Try Ctrl+Shift+R (hard refresh)
4. Clear browser cache if needed
```

### Port already in use
```bash
# If port 8000 is busy
# Edit backend/api.py line with uvicorn.run()
# Change port to 8001 or another port
# Also update project/src/utils/api.ts API_BASE_URL

# If port 5173 is busy
cd project
npm run dev -- --port 5174
```

## 📝 Example Symptoms by Category

### Head
- Severe headache
- Dizziness
- Vision changes

### Chest
- Chest pain
- Shortness of breath
- Palpitations

### Abdomen
- Severe abdominal pain
- Nausea
- Bloating

### Pelvis
- Severe pelvic pain
- Abnormal discharge
- Vaginal bleeding

### Legs
- Leg swelling
- Leg pain
- Numbness

### Skin
- Severe rash
- Itching
- Discoloration

## 🎯 Key Features Demo

### Multi-Language Support
- Switch language anytime from home screen
- All translations included: English, Hindi, Tamil, Bengali

### Loading State
- Beautiful spinner while backend analyzes
- Real-time feedback

### Error Handling
- Clear error messages if something goes wrong
- "Try Again" button to retry analysis

### Mobile Responsive
- Test on phone: Resize browser to mobile size (375px width)
- All UI adapts automatically
- Touch-friendly buttons

### Pregnancy Awareness
- Special handling for pregnant users
- Different risk calculations
- Relevant condition mapping

## 📚 API Documentation

While backend is running, visit: **http://127.0.0.1:8000/docs**

Interactive Swagger UI shows:
- All available endpoints
- Request/response formats
- Try it directly in browser

## 🔧 Configuration

### Change API URL
Edit `project/src/utils/api.ts`:
```typescript
const API_BASE_URL = 'http://127.0.0.1:8000'; // Change this
```

### Add Symptoms
Edit `project/src/data/symptoms.ts`:
```typescript
// Add new symptom to symptoms array
{
  id: 'new_symptom_id',
  name: 'Symptom Name',
  severity: 'serious' | 'moderate' | 'mild'
}
```

### Adjust Scoring
Edit `backend/scoring.py`:
```python
RED_THRESHOLD = 3  # Min points for urgent
YELLOW_THRESHOLD = 6  # Min points for moderate
```

## 📦 Build for Production

### Frontend Build
```bash
cd project
npm run build
# Creates 'dist' folder ready to deploy
```

### Backend Deployment
See `backend/README.md` for deployment options:
- Heroku
- AWS Lambda
- Docker
- Traditional VPS

## 🎓 Learning Resources

### Frontend (TypeScript + React)
- Main file: `project/src/App.tsx`
- Components: `project/src/screens/`
- Styling: `project/src/App.css`

### Backend (Python + FastAPI)
- Main file: `backend/api.py`
- Scoring logic: `backend/scoring.py`
- Medical rules: `backend/rules.py`
- See `backend/README.md` for details

## 🤝 Common Tasks

### Change Risk Score Calculation
```python
# backend/scoring.py
# Modify RED_POINTS, YELLOW_POINTS, GREEN_POINTS
```

### Add New Condition
```python
# backend/rules.py
# Add to CONDITION_RULES dictionary
```

### Update Translations
```typescript
// project/src/data/translations.ts
// Add/update translations for each language
```

### Test Different Scenarios
```
Scenario 1: Minor Issue
- 1 green symptom + notes
- Result: Green, low score

Scenario 2: Medium Issue  
- 2 yellow symptoms + notes
- Result: Yellow, medium score

Scenario 3: Urgent Issue
- 2+ red symptoms
- Result: Red, high score
```

## 📞 Support

If something doesn't work:

1. **Check logs**
   - Backend: Terminal shows errors
   - Frontend: Browser console (F12)

2. **Read documentation**
   - `INTEGRATION_GUIDE.md` - Full setup guide
   - `FRONTEND_UPDATES.md` - Frontend changes
   - `backend/README.md` - Backend details

3. **Verify setup**
   - Both servers running? (http://127.0.0.1:8000 + http://localhost:5173)
   - Latest dependencies installed? (pip + npm)
   - Port conflicts? (try different ports)

## ✅ Success Checklist

- [x] Backend started successfully
- [x] Frontend started successfully
- [x] Can select symptoms and analyze
- [x] Results display with colors
- [x] Risk score visible
- [x] Can download report
- [x] Can restart from results
- [x] Works on mobile size
- [x] No console errors

## 🎉 You're Ready!

The complete SakhiAI app is now running! 

**Next Steps:**
- Try different symptom combinations
- Test all languages
- Download a report
- Review backend API docs
- Check mobile responsiveness
- Deploy to production (see INTEGRATION_GUIDE.md)

---

**Questions?** See `INTEGRATION_GUIDE.md` for comprehensive documentation.

**Happy Testing!** 🎯
