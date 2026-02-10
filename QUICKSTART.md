# BFHL API - Quick Start Guide

## ⚡ INSTANT SETUP (3 Steps)

### Step 1: Install Dependencies (✅ Already Done)

```bash
cd /home/shreyas-pareek/Desktop/shrikant
npm install
```

**Status:** COMPLETED - 109 packages installed, 0 vulnerabilities

---

### Step 2: Add Your Google Gemini API Key

1. **Get API Key:** Visit https://makersuite.google.com/app/apikey
2. **Edit .env file:**
   ```bash
   nano .env
   ```
3. **Replace the placeholder:**
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```
4. **Save and exit**

---

### Step 3: Start the Server

```bash
npm start
```

You should see:

```
🚀 BFHL API Server Running
Port: 3000
Endpoints:
• GET  /health     - Health check
• POST /bfhl       - Main operations endpoint
```

---

## 🧪 TEST THE API

### Health Check

```bash
curl http://localhost:3000/health
```

### Fibonacci

```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 10}'
```

### Prime Numbers

```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"prime": [1,2,3,4,5,6,7,8,9,10]}'
```

### LCM

```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"lcm": [4,6,8]}'
```

### HCF

```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"hcf": [24,36,48]}'
```

### AI Question (Requires API Key)

```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"AI": "What is the capital of France?"}'
```

---

## 🚀 DEPLOY TO PRODUCTION

### Option 1: Vercel (1 Minute)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Add GEMINI_API_KEY in Vercel dashboard
# Then deploy to production
vercel --prod
```

### Option 2: Render (2 Minutes)

1. Go to https://render.com
2. Create new "Web Service"
3. Connect this repository
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Add Environment Variable: `GEMINI_API_KEY`
7. Click "Create Web Service"

### Option 3: Railway (1 Minute)

```bash
npm install -g @railway/cli
railway login
railway init
railway variables set GEMINI_API_KEY=your_key
railway up
```

---

## 📊 PROJECT STATUS

✅ **ALL TESTS PASSED**

- Health endpoint: ✅
- Fibonacci: ✅
- Prime filtering: ✅
- LCM calculation: ✅
- HCF calculation: ✅
- Error handling: ✅

✅ **PRODUCTION READY**

- Zero errors
- Zero vulnerabilities
- All security features enabled
- Rate limiting active
- Input validation complete

---

## 📁 PROJECT STRUCTURE

```
shrikant/
├── src/
│   ├── config/config.js       # Configuration
│   ├── middleware/            # Validation & errors
│   ├── routes/                # API endpoints
│   ├── services/aiService.js  # Gemini AI
│   ├── utils/math.js          # Math functions
│   └── server.js              # Entry point
├── test/test-api.js           # Test suite
├── .env                       # Your API key here
├── package.json               # Dependencies
└── README.md                  # Full documentation
```

---

## 🎯 OPERATIONS REFERENCE

| Operation   | Input               | Output Example             |
| ----------- | ------------------- | -------------------------- |
| `fibonacci` | Integer (10)        | `[0,1,1,2,3,5,8,13,21,34]` |
| `prime`     | Array `[1,2,3,4,5]` | `[2,3,5]`                  |
| `lcm`       | Array `[4,6,8]`     | `24`                       |
| `hcf`       | Array `[24,36,48]`  | `12`                       |
| `AI`        | String question     | Single word answer         |

---

## ⚠️ IMPORTANT NOTES

1. **One Operation Per Request:** Send exactly ONE operation at a time
2. **API Key Required:** AI endpoint needs valid Gemini API key
3. **Response Format:** Always includes `is_success`, `official_email`, and `data`/`error`
4. **Rate Limit:** 100 requests per 15 minutes per IP

---

## 📞 NEED HELP?

- **Full Documentation:** [README.md](file:///home/shreyas-pareek/Desktop/shrikant/README.md)
- **Walkthrough:** See walkthrough.md in brain folder
- **Email:** shrikant1486.be23@chitkarauniversity.edu.in

---

**🎉 YOUR API IS READY TO USE!**

The server is currently running on http://localhost:3000
