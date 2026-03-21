# Setting Up API Connection in v0

Since the v0 preview runs on a cloud URL (not localhost), you need to configure the backend URL properly.

## Step-by-Step Setup in v0

### 1. Open Project Settings
Click the **Settings** button in the top-right corner of the v0 editor.

### 2. Go to "Vars" Section
Click on **Vars** to manage environment variables.

### 3. Add Backend URL Variable
Create a new variable:
- **Name:** `NEXT_PUBLIC_API_URL`
- **Value:** Your backend URL (see options below)

### 4. Save and Refresh
- Save the variable
- Refresh the preview (F5 or preview pane refresh button)

---

## Backend URL Options

### Option A: Local Machine with Ngrok Tunnel (Recommended for Testing)

This allows your cloud-hosted frontend to reach your local backend.

#### Step 1: Download Ngrok
- Go to: https://ngrok.com/download
- Download for your OS (Mac, Windows, Linux)
- Extract and add to PATH

#### Step 2: Start Backend
```bash
cd backend
python -m pip install -r requirements.txt
python -m uvicorn api:app --reload --port 8000
```

#### Step 3: Create Ngrok Tunnel
```bash
ngrok http 8000
```

You'll see output like:
```
Session Status                online
Account                       username@example.com
Version                       3.X.X
Region                        us-east-1
Hostname                       xxxxxxx.ngrok.io
Public URL                     https://xxxxxxx.ngrok.io
```

#### Step 4: Use the Ngrok URL
Copy the "Public URL" (e.g., `https://xxxxxxx.ngrok.io`)

In v0 settings, set:
- **NEXT_PUBLIC_API_URL:** `https://xxxxxxx.ngrok.io`

---

### Option B: Cloud Deployment

Deploy your backend to the cloud (Vercel, Railway, Heroku, etc.)

#### For Vercel:
```bash
cd backend
vercel deploy
```

Then set:
- **NEXT_PUBLIC_API_URL:** `https://your-backend.vercel.app`

#### For Railway:
```bash
# Login to Railway
railway login

# Deploy from backend folder
cd backend
railway up
```

Then set:
- **NEXT_PUBLIC_API_URL:** Your Railway deployment URL

---

## Testing the Connection

### 1. Enable Debug Mode
After setting the environment variable, reload the preview.

### 2. Open Browser Console
- In the v0 preview, right-click and select "Inspect"
- Go to the "Console" tab
- Look for messages like:

```
[SakhiAI] Sending request to: https://xxxxxxx.ngrok.io/analyze
[SakhiAI] API response received successfully
```

### 3. Test by Analyzing Symptoms
- Go through the symptom selection
- Click "Get Results"
- Watch the console for debug messages
- Results should appear on screen

---

## Common Issues in v0

### Issue: "Backend server not reachable"

**Cause:** The URL in `NEXT_PUBLIC_API_URL` is wrong or backend is offline

**Solution:**
1. Double-check the backend URL in v0 settings
2. Test backend is running: Open URL in browser → should see FastAPI docs or error
3. If using ngrok, make sure tunnel is still active (expires after 2 hours on free tier)

### Issue: "Request timed out"

**Cause:** Backend is taking too long or ngrok tunnel is slow

**Solution:**
1. Check backend is actually running
2. Check backend logs for errors
3. Try increasing timeout in `src/utils/api.ts` line 45 from 15000 to 30000

### Issue: CORS Error in Console

**Cause:** Frontend and backend have CORS mismatch

**Solution:**
1. Backend should have CORS enabled (FastAPI default)
2. Check console for specific CORS error
3. Backend URL must match exactly (including protocol and port)

---

## Using Mock Mode (No Backend Required)

If you just want to test the UI without a backend:

### In v0 Settings → Vars:
- **REACT_APP_USE_MOCK:** `true`

This will return dummy health analysis data for testing.

---

## Environment Variable Checklist

After setting variables in v0:

- [ ] Click "Save" in Vars section
- [ ] Refresh the preview pane (F5)
- [ ] Open browser console (right-click → Inspect)
- [ ] Try the symptom analysis
- [ ] Check console for `[SakhiAI]` debug messages
- [ ] Verify the URL shown in debug message is correct
- [ ] Confirm backend is running/accessible at that URL

---

## Quick Reference: URL Formats

```
Local backend:
NEXT_PUBLIC_API_URL=http://localhost:8000

Ngrok tunnel:
NEXT_PUBLIC_API_URL=https://xxxxxxx.ngrok.io

Vercel deployment:
NEXT_PUBLIC_API_URL=https://sakhiai-backend.vercel.app

Railway deployment:
NEXT_PUBLIC_API_URL=https://sakhiai-backend-prod.up.railway.app

Heroku deployment:
NEXT_PUBLIC_API_URL=https://sakhiai-backend.herokuapp.com
```

---

## Ngrok Free Tier Limitations

**Free tier restrictions:**
- URL changes every time you restart
- 2-hour session limit (auto-disconnects)
- Max 40 connections/minute

**Solution:**
- Upgrade to paid tier for static URL
- OR: Deploy backend to cloud for permanent URL

---

## Need Help?

1. Check `/vercel/share/v0-project/API_CONNECTION_SETUP.md` for full setup guide
2. Enable REACT_APP_USE_MOCK=true to test UI separately
3. Check browser console for [SakhiAI] debug messages
4. Verify backend is accessible by opening URL in browser

