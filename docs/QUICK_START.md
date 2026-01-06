# Quick Start Guide

Get StudyPlan Copilot up and running in 30 minutes for hackathon demo.

## Prerequisites Check

- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] MongoDB running (local or Atlas connection string)
- [ ] OpenAI API key (or HuggingFace for embeddings)

## 5-Minute Setup

### 1. Backend Setup (2 minutes)

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/studyplan
OPENAI_API_KEY=sk-your-key-here
JWT_SECRET=any-random-string
NODE_ENV=development
```

Start backend:
```bash
npm run dev
```

Verify: `curl http://localhost:5000/health`

### 2. Frontend Setup (2 minutes)

```bash
cd frontend
npm install
cp .env.example .env
```

Edit `.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start frontend:
```bash
npm start
```

Verify: Open `http://localhost:3000`

### 3. Test Flow (1 minute)

1. Create a course via UI
2. Upload a PDF (syllabus or notes)
3. Generate study plan
4. View plan in UI

## Hackathon Demo Checklist

### Core Features to Demo

- [ ] **Material Upload**: Upload PDF, see processing status
- [ ] **Plan Generation**: Create study plan from syllabus
- [ ] **Plan View**: Show week-by-week breakdown
- [ ] **Quiz Generation**: Generate quiz for a topic
- [ ] **Quiz Taking**: Complete quiz, see results
- [ ] **Mastery Tracking**: View mastery map with colors
- [ ] **RAG Chat**: Ask question, see answer with citations
- [ ] **Plan Adaptation**: Miss days, see plan update

### Demo Script (5 minutes)

1. **Introduction** (30s)
   - "StudyPlan Copilot helps students create adaptive study plans"
   - Show dashboard with 2 courses

2. **Material Upload** (30s)
   - Upload syllabus PDF
   - Show processing status
   - Explain RAG pipeline

3. **Plan Generation** (1 min)
   - Generate plan for Data Structures course
   - Show week-by-week breakdown
   - Explain dependency-aware scheduling

4. **Quiz & Mastery** (1.5 min)
   - Take quiz on Arrays topic
   - Show results and mastery update
   - Display mastery map with color coding

5. **RAG Chat** (1 min)
   - Ask: "What is a binary search tree?"
   - Show answer with citations
   - Highlight source attribution

6. **Adaptive Planning** (1 min)
   - Simulate missed study days
   - Show plan auto-adjustment
   - Explain reflection loop

## Common Issues & Fixes

### Backend won't start
- Check MongoDB is running: `mongod --version`
- Verify `.env` file exists and has correct values
- Check port 5000 is not in use

### Frontend can't connect
- Verify `REACT_APP_API_URL` in `.env`
- Check backend is running on correct port
- Check CORS settings in `backend/src/server.js`

### PDF upload fails
- Check file size (max 50MB)
- Verify `pdf-parse` dependency installed
- Check MongoDB connection

### RAG not working
- Verify OpenAI API key is valid
- Check API quota/limits
- Fallback: Use in-memory keyword matching (already implemented)

## Minimal Viable Demo

If time is limited, focus on:

1. **Upload PDF** → Show processing
2. **Generate Plan** → Show week breakdown
3. **Take Quiz** → Show mastery update
4. **Ask Question** → Show RAG answer with citations

This demonstrates all core agentic behaviors in 2 minutes.

## Production Readiness Checklist

For post-hackathon:

- [ ] Add authentication (JWT)
- [ ] Implement proper error handling
- [ ] Add input validation
- [ ] Set up logging (Winston/Morgan)
- [ ] Add rate limiting
- [ ] Implement caching (Redis)
- [ ] Add unit tests
- [ ] Set up CI/CD
- [ ] Add monitoring (Sentry)
- [ ] Optimize database queries
- [ ] Add pagination for large datasets

## Resources

- **API Docs**: `docs/API_SPEC.md`
- **Algorithms**: `docs/ALGORITHMS.md`
- **Deployment**: `docs/DEPLOYMENT.md`
- **Full Structure**: `docs/FOLDER_STRUCTURE.md`

## Support

For issues during hackathon:
1. Check logs: `backend` and `frontend` console output
2. Verify environment variables
3. Test API endpoints with Postman/curl
4. Check MongoDB connection

---

**Good luck with your hackathon! 🚀**

