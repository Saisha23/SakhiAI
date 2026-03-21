# SakhiAI API Connection Setup Guide

## Overview
This guide explains how to connect your SakhiAI frontend to the FastAPI backend server.

---

## Quick Setup (Local Development)

### 1. Ensure Backend is Running
```bash
cd backend
python -m pip install -r requirements.txt
python -m uvicorn api:app --reload --port 8000
```

The backend should be accessible at `http://localhost:8000`

### 2. Set Frontend Environment Variable

Create a `.env.local` file in the `project/` directory:

```bash
# For Create React App (Vite/React):
REACT_APP_API_URL=http://localhost:8000

# For Next.js:
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 3. Run Frontend
```bash
cd project
npm install
npm start  # or npm run dev for Next.js
```

---

## Cloud Deployment (v0 Preview / Vercel)

When the frontend is deployed to a cloud URL (like v0 preview), it cannot reach `http://localhost:8000`.

### Option 1: Deploy Backend to Cloud
Set the environment variable to your cloud backend URL:
```
NEXT_PUBLIC_API_URL=https://your-backend-domain.com
```

### Option 2: Use Local Tunnel (Ngrok)
1. Install ngrok: https://ngrok.com/download
2. Create ngrok account and get auth token
3. Run backend on port 8000
4. In another terminal:
   ```bash
   ngrok http 8000
   ```
5. Copy the forwarding URL (e.g., `https://abc123.ngrok.io`)
6. Set environment variable:
   ```
   NEXT_PUBLIC_API_URL=https://abc123.ngrok.io
   ```

---

## Testing & Debugging

### Enable Debug Logging
The API client includes detailed console logging. Open browser dev tools (F12) and check the Console tab for messages like:

```
[SakhiAI] Sending request to: http://localhost:8000/analyze
[SakhiAI] API response received successfully
[SakhiAI] Network error - backend not reachable at: http://localhost:8000
```

### Common Issues

#### 1. "Backend server not reachable"
- Check that backend is running: `http://localhost:8000/docs`
- Should show FastAPI Swagger UI
- Verify the port matches your environment variable

#### 2. "Request timed out"
- Backend is slow or not responding
- Check backend logs for errors
- Increase timeout in `src/utils/api.ts` (currently 15 seconds)

#### 3. CORS Errors
- Frontend and backend are on different origins
- Backend needs CORS enabled (FastAPI has this by default)
- Check browser console for CORS errors

#### 4. "Unable to connect"
- Internet connection issue
- Firewall blocking the connection
- Backend domain/port is incorrect

### Testing with Mock Mode
If you want to test the UI without the backend:

```bash
# Create or edit .env.local:
REACT_APP_USE_MOCK=true
```

This will return dummy responses and let you test the full UI.

---

## Architecture

### Request Flow
```
Frontend (React) 
  ↓
API Utility (src/utils/api.ts)
  ↓
Environment Variable (NEXT_PUBLIC_API_URL)
  ↓
Backend (FastAPI on port 8000)
  ↓
Analysis Engine (Python)
  ↓
Response → Frontend
```

### Error Handling Flow
```
API Request
  ↓
Success? ✓ Show Results
Timeout? → "Request timed out"
Network Error? → "Backend not reachable"
HTTP Error? → Show error detail from backend
Parse Error? → "Invalid response"
```

---

## API Endpoint Details

### POST /analyze
**Request:**
```json
{
  "language": "en",
  "is_pregnant": false,
  "symptoms": ["fever", "cough"],
  "text": "Optional additional notes"
}
```

**Response:**
```json
{
  "urgency": "moderate",
  "score": 5,
  "summary": "...",
  "why": "...",
  "recommendations": [...],
  "possible_conditions": [...],
  "when_to_see_doctor": "..."
}
```

---

## Environment Variables Reference

### Frontend Environment Variables

| Variable | Purpose | Example |
|----------|---------|---------|
| `NEXT_PUBLIC_API_URL` | Backend server URL | `http://localhost:8000` |
| `REACT_APP_API_URL` | Backend server URL (alternative) | `http://localhost:8000` |
| `REACT_APP_USE_MOCK` | Enable mock responses | `true` or `false` |

### Note
- Use `NEXT_PUBLIC_` prefix for Next.js (exposed to browser)
- Use `REACT_APP_` prefix for Create React App (exposed to browser)
- Both work, prefer `NEXT_PUBLIC_` for Next.js projects

---

## Troubleshooting Checklist

- [ ] Backend is running on port 8000
- [ ] Backend shows FastAPI Swagger UI at `http://localhost:8000/docs`
- [ ] Frontend environment variable is set correctly
- [ ] Frontend is restarted after changing environment variables
- [ ] Browser developer console shows no CORS errors
- [ ] API debug logs show the correct URL being requested
- [ ] Backend logs show the request arriving
- [ ] Firewall allows connections to backend port
- [ ] No proxy/VPN blocking the connection

---

## Getting Help

1. Check browser console (F12) for [SakhiAI] debug messages
2. Check backend logs for errors
3. Try mock mode to isolate frontend issues
4. Verify backend is responding: `curl http://localhost:8000/docs`

