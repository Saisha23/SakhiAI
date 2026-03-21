# Quick Fix Reference - API Connection

## The Problem
Frontend says "Failed to fetch" → Backend is unreachable

## The Solution (Pick One)

### ✅ Option 1: Ngrok Tunnel (5 minutes, Recommended for Testing)

```bash
# Terminal 1: Start backend
cd backend && python -m uvicorn api:app --port 8000

# Terminal 2: Create tunnel
ngrok http 8000
# → Copy URL like: https://abc123.ngrok.io

# v0 Settings → Vars:
NEXT_PUBLIC_API_URL=https://abc123.ngrok.io
```

### ✅ Option 2: Cloud Deploy (10 minutes, Recommended for Production)

```bash
# Deploy backend to Vercel
cd backend && vercel deploy
# → Get URL like: https://sakhiai-backend.vercel.app

# v0 Settings → Vars:
NEXT_PUBLIC_API_URL=https://sakhiai-backend.vercel.app
```

### ✅ Option 3: Local Development Only (No Cloud)

```bash
# .env.local in project/ folder:
NEXT_PUBLIC_API_URL=http://localhost:8000

# Frontend and backend both on localhost
```

### ✅ Option 4: Test UI Only (No Backend)

```bash
# .env.local in project/ folder:
REACT_APP_USE_MOCK=true

# Frontend works with dummy data
```

---

## Verify It Works

1. **Set environment variable** (in v0 Settings → Vars or .env.local)
2. **Refresh preview** (F5)
3. **Open browser console** (Right-click → Inspect → Console)
4. **Look for success message:**
   ```
   [SakhiAI] Sending request to: https://your-backend-url.com/analyze
   [SakhiAI] API response received successfully
   ```
5. **Try symptom analysis** → Results appear

---

## If Still Not Working

### Check Backend is Running
```bash
# Should show FastAPI docs
curl http://localhost:8000/docs
```

### Check Environment Variable
- v0: Settings → Vars → Look for NEXT_PUBLIC_API_URL
- Local: Check .env.local file exists and has correct URL

### Check Console for Errors
- Browser Console (F12) → Look for [SakhiAI] messages
- Shows which URL is being tried
- Shows exact error type

### Common Errors

| Error | Fix |
|-------|-----|
| "Backend server not reachable" | Backend not running, check URL |
| "Request timed out" | Backend is slow, check logs |
| "Failed to fetch" | Backend domain/port wrong, check env var |

---

## URLs by Deployment Type

```
LOCALHOST:
http://localhost:8000

NGROK:
https://xxxxxxx.ngrok.io

VERCEL:
https://sakhiai-backend.vercel.app

RAILWAY:
https://sakhiai-production-prod.up.railway.app

HEROKU:
https://sakhiai-backend.herokuapp.com
```

---

## Next Steps

1. Pick deployment option (1-4 above)
2. Set NEXT_PUBLIC_API_URL variable
3. Refresh preview
4. Check console for [SakhiAI] messages
5. Test symptom analysis
6. Read full guides if issues:
   - `API_CONNECTION_SETUP.md` - Full technical guide
   - `V0_ENVIRONMENT_SETUP.md` - v0-specific steps

