# Deployment Guide

This guide covers deploying StudyPlan Copilot to production environments.

---

## Prerequisites

- GitHub account
- Vercel account (frontend)
- Render/Railway account (backend)
- MongoDB Atlas account (database)
- OpenAI API key (or HuggingFace for embeddings)

---

## Frontend Deployment (Vercel)

### Step 1: Prepare Frontend

```bash
cd frontend
npm run build
```

### Step 2: Deploy to Vercel

**Option A: Vercel CLI**
```bash
npm i -g vercel
vercel login
vercel --prod
```

**Option B: GitHub Integration**
1. Push code to GitHub
2. Connect repository to Vercel
3. Configure environment variables:
   - `REACT_APP_API_URL`: Your backend URL

### Step 3: Environment Variables

In Vercel dashboard, add:
```
REACT_APP_API_URL=https://your-backend.railway.app/api
```

---

## Backend Deployment (Railway)

### Step 1: Prepare Backend

```bash
cd backend
# Ensure package.json has start script
```

### Step 2: Deploy to Railway

1. Create new project on Railway
2. Connect GitHub repository
3. Select `backend` folder as root
4. Railway auto-detects Node.js

### Step 3: Environment Variables

Add in Railway dashboard:
```
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/studyplan
OPENAI_API_KEY=sk-...
JWT_SECRET=your-secret-key
NODE_ENV=production
```

### Step 4: Custom Domain (Optional)

1. Go to Settings → Domains
2. Add custom domain
3. Update CORS in backend to allow frontend domain

---

## Database Setup (MongoDB Atlas)

### Step 1: Create Cluster

1. Sign up at mongodb.com/cloud/atlas
2. Create free cluster (M0)
3. Note connection string

### Step 2: Configure Access

1. Network Access: Add `0.0.0.0/0` (or Railway IP)
2. Database Access: Create user with read/write permissions

### Step 3: Connection String

Format:
```
mongodb+srv://username:password@cluster.mongodb.net/studyplan?retryWrites=true&w=majority
```

---

## RAG Service Deployment

### Option 1: Python Microservice (Render)

**Create `rag-service/requirements.txt`:**
```
fastapi==0.104.1
uvicorn==0.24.0
sentence-transformers==2.2.2
faiss-cpu==1.7.4
PyMuPDF==1.23.0
```

**Create `rag-service/main.py`:**
```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/retrieve")
async def retrieve(query: str, top_k: int = 5):
    # RAG retrieval logic
    pass
```

**Deploy:**
1. Create new service on Render
2. Select Python environment
3. Build command: `pip install -r requirements.txt`
4. Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

### Option 2: Node.js Integration

Use Chroma or OpenAI embeddings directly in Node.js backend (simpler for hackathon).

---

## Environment Configuration

### Development

**Backend `.env`:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/studyplan
OPENAI_API_KEY=sk-...
JWT_SECRET=dev-secret
NODE_ENV=development
```

**Frontend `.env`:**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Production

**Backend (Railway):**
```env
PORT=5000
MONGODB_URI=mongodb+srv://...
OPENAI_API_KEY=sk-...
JWT_SECRET=production-secret-min-32-chars
NODE_ENV=production
CORS_ORIGIN=https://your-app.vercel.app
```

**Frontend (Vercel):**
```env
REACT_APP_API_URL=https://your-backend.railway.app/api
```

---

## CORS Configuration

**Backend (`server.js`):**
```javascript
const cors = require('cors');

app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true
}));
```

---

## Health Checks

**Backend Health Endpoint:**
```javascript
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});
```

Configure in Railway:
- Health check path: `/health`
- Health check interval: 60s

---

## Monitoring & Logging

### Railway Logs

Railway provides built-in logs. Access via dashboard.

### Error Tracking (Optional)

Add Sentry for production:
```javascript
const Sentry = require('@sentry/node');

Sentry.init({
    dsn: process.env.SENTRY_DSN,
    environment: process.env.NODE_ENV
});
```

---

## SSL/HTTPS

- **Vercel**: Automatic SSL via Let's Encrypt
- **Railway**: Automatic SSL for *.railway.app domains
- **Custom domains**: Configure DNS and SSL in respective dashboards

---

## Database Migrations

For hackathon, migrations are minimal. In production:

```javascript
// migrations/001_initial_schema.js
async function up(db) {
    await db.collection('courses').createIndex({ courseId: 1 });
    await db.collection('plans').createIndex({ courseId: 1 });
}
```

---

## Backup Strategy

### MongoDB Atlas Backups

1. Enable automated backups in Atlas
2. Retention: 7 days (free tier) or 30 days (paid)

### Manual Backup

```bash
mongodump --uri="mongodb+srv://..." --out=backup/
```

---

## Scaling Considerations

### Backend

- **Horizontal scaling**: Railway auto-scales based on traffic
- **Database connection pooling**: Use connection limits
- **Caching**: Add Redis for session/query caching (optional)

### Frontend

- **CDN**: Vercel provides global CDN
- **Static assets**: Optimize images, use lazy loading

---

## Troubleshooting

### Backend won't start

1. Check environment variables
2. Verify MongoDB connection
3. Check logs: `railway logs`

### Frontend can't connect to backend

1. Verify `REACT_APP_API_URL` is correct
2. Check CORS configuration
3. Verify backend is running

### RAG service slow

1. Use smaller embedding model (all-MiniLM-L6-v2)
2. Reduce chunk size
3. Cache embeddings

---

## Cost Estimation (Hackathon)

### Free Tier

- **Vercel**: Free (hobby plan)
- **Railway**: $5/month free credit
- **MongoDB Atlas**: Free M0 cluster
- **OpenAI**: Pay-as-you-go (~$0.002 per 1K tokens)

### Estimated Monthly Cost

- **Low usage**: $5-10/month
- **Medium usage**: $20-30/month

---

## Post-Deployment Checklist

- [ ] Frontend deployed and accessible
- [ ] Backend health check passing
- [ ] Database connection working
- [ ] Environment variables set
- [ ] CORS configured correctly
- [ ] Test upload functionality
- [ ] Test plan generation
- [ ] Test quiz generation
- [ ] Test RAG chat
- [ ] Monitor error logs

---

## Demo Deployment URLs

After deployment, update README.md with:
- Frontend URL: `https://studyplan-copilot.vercel.app`
- Backend URL: `https://studyplan-backend.railway.app`
- API Docs: `https://studyplan-backend.railway.app/api/docs`

---

## Support

For deployment issues:
1. Check Railway/Vercel logs
2. Verify environment variables
3. Test locally first
4. Check MongoDB Atlas connection

