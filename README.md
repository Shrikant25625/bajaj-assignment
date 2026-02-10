# BFHL Production API

A production-grade REST API built with Node.js and Express that handles mathematical operations (Fibonacci, Prime filtering, LCM, HCF) and AI-powered question answering using Google Gemini.

## 🚀 Features

- **Mathematical Operations**
  - Fibonacci sequence generation
  - Prime number filtering
  - LCM (Least Common Multiple) calculation
  - HCF/GCD (Highest Common Factor) calculation

- **AI Integration**
  - Single-word answers powered by Google Gemini AI
  - Graceful error handling

- **Production Ready**
  - Comprehensive input validation
  - Rate limiting (100 requests per 15 minutes)
  - Security headers (Helmet.js)
  - CORS support
  - Request logging
  - Error handling
  - Health check endpoint

## 📋 Prerequisites

- Node.js >= 18.0.0
- NPM or Yarn
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

## 🛠️ Installation

1. **Clone the repository** (or use the existing directory):

   ```bash
   cd /home/shreyas-pareek/Desktop/shrikant
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Configure environment variables**:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your Google Gemini API key:

   ```env
   PORT=3000
   NODE_ENV=production
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   OFFICIAL_EMAIL=shrikant1486.be23@chitkarauniversity.edu.in
   ```

## 🏃‍♂️ Running the Application

### Development Mode (with auto-reload):

```bash
npm run dev
```

### Production Mode:

```bash
npm start
```

The server will start on `http://localhost:3000`

## 📡 API Endpoints

### 1. Health Check

```http
GET /health
```

**Response:**

```json
{
  "is_success": true,
  "official_email": "shrikant1486.be23@chitkarauniversity.edu.in"
}
```

### 2. Main Operations Endpoint

```http
POST /bfhl
```

#### Fibonacci

**Request:**

```json
{
  "fibonacci": 10
}
```

**Response:**

```json
{
  "is_success": true,
  "official_email": "shrikant1486.be23@chitkarauniversity.edu.in",
  "data": [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
}
```

#### Prime Numbers

**Request:**

```json
{
  "prime": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
}
```

**Response:**

```json
{
  "is_success": true,
  "official_email": "shrikant1486.be23@chitkarauniversity.edu.in",
  "data": [2, 3, 5, 7]
}
```

#### LCM (Least Common Multiple)

**Request:**

```json
{
  "lcm": [4, 6, 8]
}
```

**Response:**

```json
{
  "is_success": true,
  "official_email": "shrikant1486.be23@chitkarauniversity.edu.in",
  "data": 24
}
```

#### HCF (Highest Common Factor)

**Request:**

```json
{
  "hcf": [24, 36, 48]
}
```

**Response:**

```json
{
  "is_success": true,
  "official_email": "shrikant1486.be23@chitkarauniversity.edu.in",
  "data": 12
}
```

#### AI Question Answering

**Request:**

```json
{
  "AI": "What is the capital of France?"
}
```

**Response:**

```json
{
  "is_success": true,
  "official_email": "shrikant1486.be23@chitkarauniversity.edu.in",
  "data": "Paris"
}
```

### Error Response Format

```json
{
  "is_success": false,
  "official_email": "shrikant1486.be23@chitkarauniversity.edu.in",
  "error": "Error message here"
}
```

## 🧪 Testing

Run the automated test suite:

1. Start the server:

   ```bash
   npm start
   ```

2. In another terminal, run tests:
   ```bash
   npm test
   ```

### Manual Testing with cURL

**Health Check:**

```bash
curl http://localhost:3000/health
```

**Fibonacci:**

```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 10}'
```

**Prime Numbers:**

```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"prime": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}'
```

**LCM:**

```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"lcm": [4, 6, 8]}'
```

**HCF:**

```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"hcf": [24, 36, 48]}'
```

**AI Question:**

```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"AI": "What is the capital of France?"}'
```

**Invalid Request (Multiple Operations):**

```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 5, "prime": [1, 2, 3]}'
```

## 🚀 Deployment

### Deploy to Vercel

1. **Install Vercel CLI**:

   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:

   ```bash
   vercel login
   ```

3. **Deploy**:

   ```bash
   vercel
   ```

4. **Set environment variables in Vercel dashboard**:
   - Go to your project settings
   - Add `GEMINI_API_KEY` in Environment Variables
   - Add `OFFICIAL_EMAIL` in Environment Variables

5. **Deploy to production**:
   ```bash
   vercel --prod
   ```

### Deploy to Render

1. **Create a new Web Service** on [Render](https://render.com)

2. **Connect your repository**

3. **Configure the service**:
   - Build Command: `npm install`
   - Start Command: `npm start`

4. **Add environment variables**:
   - `GEMINI_API_KEY`: Your Gemini API key
   - `OFFICIAL_EMAIL`: shrikant1486.be23@chitkarauniversity.edu.in
   - `NODE_ENV`: production

5. **Deploy**

### Deploy to Railway

1. **Install Railway CLI**:

   ```bash
   npm install -g @railway/cli
   ```

2. **Login**:

   ```bash
   railway login
   ```

3. **Initialize project**:

   ```bash
   railway init
   ```

4. **Add environment variables**:

   ```bash
   railway variables set GEMINI_API_KEY=your_key_here
   railway variables set OFFICIAL_EMAIL=shrikant1486.be23@chitkarauniversity.edu.in
   ```

5. **Deploy**:
   ```bash
   railway up
   ```

## 📁 Project Structure

```
shrikant/
├── src/
│   ├── config/
│   │   └── config.js          # Configuration management
│   ├── middleware/
│   │   ├── errorHandler.js    # Global error handling
│   │   └── validator.js       # Request validation
│   ├── routes/
│   │   ├── bfhl.routes.js     # Main operations routes
│   │   └── health.routes.js   # Health check route
│   ├── services/
│   │   └── aiService.js       # Google Gemini AI integration
│   ├── utils/
│   │   └── math.js            # Mathematical utilities
│   ├── app.js                 # Express app configuration
│   └── server.js              # Server entry point
├── test/
│   └── test-api.js            # API test suite
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore rules
├── package.json               # Dependencies and scripts
├── vercel.json                # Vercel deployment config
└── README.md                  # This file
```

## 🔒 Security Features

- **Helmet.js**: Security headers
- **Rate Limiting**: 100 requests per 15 minutes
- **Input Validation**: Strict type checking and sanitization
- **Size Limits**: Protection against large payloads
- **CORS**: Configurable cross-origin requests
- **Environment Variables**: No hardcoded secrets

## ⚠️ Error Handling

The API handles various error scenarios:

- **400 Bad Request**: Invalid input, multiple operations, wrong data types
- **404 Not Found**: Invalid endpoints
- **500 Internal Server Error**: AI service failures, unexpected errors

## 📝 Notes

- Maximum Fibonacci terms: 10,000
- Maximum array size: 1,000 elements
- Maximum AI question length: 1,000 characters
- AI returns single-word answers only

## 🤝 Support

For issues or questions, contact: shrikant1486.be23@chitkarauniversity.edu.in

## 📄 License

MIT
