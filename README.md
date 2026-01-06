# StudyPlan Copilot 🚀

**An AI-powered learning agent that helps students create, track, and adapt personalized study plans for dense academic courses.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Hackathon Ready](https://img.shields.io/badge/Hackathon-Ready-brightgreen)](https://github.com)

## 🎯 Overview

StudyPlan Copilot solves the problem of fragmented study planning by providing a unified system that:
- **Organizes** course materials (syllabi, lecture notes, textbooks, past exams) into actionable study schedules
- **Adapts** plans based on missed study days, quiz performance, and mastery tracking
- **Answers questions** with citation-backed responses using RAG (Retrieval-Augmented Generation)
- **Tracks mastery** with color-coded syllabus maps and adaptive quiz generation

## ✨ Key Features

### 📚 Material Management
- Upload PDFs (syllabi, notes, textbooks, exams)
- Automatic text extraction and chunking
- Vector embeddings for semantic search

### 📅 Adaptive Study Planning
- Week-by-week personalized schedules
- Dependency-aware topic ordering
- Spaced repetition for review cycles
- Dynamic rescheduling on missed days or low scores

### 🧠 RAG-Powered Q&A
- Ask questions about course materials
- Answers include source citations (document, page, excerpt)
- Confidence scoring for responses

### 📊 Mastery Tracking
- Color-coded syllabus map (Strong/Medium/Weak/Unstarted)
- Exponential moving average for mastery calculation
- Automatic reinforcement scheduling for weak topics

### 🎯 Adaptive Quizzes
- Topic-based quiz generation
- Difficulty scaling (easy/medium/hard)
- Multiple question types (MCQ, short answer, true/false)
- Automatic mastery updates post-quiz

### 🔄 Agentic Behavior
- **Multi-step planning**: Syllabus → Roadmap → Daily Tasks
- **Tool use**: PDF retrieval, quiz generation, scheduling
- **Memory**: Progress storage, weak topic recall
- **Reflection loops**: Re-evaluate plan post-quiz, reschedule based on performance

## 🏗️ Architecture

```
┌─────────────────┐
│   React Frontend│  (PWA, Offline Support)
└────────┬────────┘
         │ REST API
┌────────▼────────┐
│  Express Backend│  (Node.js)
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
┌───▼───┐ ┌──▼────┐
│ MongoDB│ │ FAISS │  (Vector Store)
└───────┘ └───────┘
```

### Core Components

1. **Planning Agent**: Generates study plans from syllabus
2. **Retrieval Agent**: RAG-based question answering
3. **Assessment Agent**: Quiz generation and evaluation
4. **Reflection Agent**: Plan updates based on performance

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- MongoDB (local or Atlas)
- Python 3.9+ (for RAG service, optional if using Node.js embeddings)


# Backend setup
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and API keys

# Frontend setup
cd ../frontend
npm install
cp .env.example .env
# Edit .env with your backend API URL

# Start backend (from backend/)
npm run dev

# Start frontend (from frontend/)
npm start
```

### Environment Variables

**Backend (.env)**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/studyplan
OPENAI_API_KEY=your_key_here
JWT_SECRET=your_secret_here
NODE_ENV=development
```

**Frontend (.env)**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 📖 Documentation

- [API Specification](./docs/API_SPEC.md) - Complete REST API documentation
- [RAG Pipeline](./docs/RAG_PIPELINE.md) - Retrieval-Augmented Generation details
- [Algorithms](./docs/ALGORITHMS.md) - Study planning and mastery algorithms
- [Deployment Guide](./docs/DEPLOYMENT.md) - Production deployment instructions

## 🎮 Demo Flows

### Course 1: Data Structures (CS 201)
1. Upload syllabus PDF → System extracts topics
2. Generate plan (8 hrs/week, 3 weeks to exam)
3. Complete Week 1 tasks → Take quiz on Arrays
4. Score 92% → Mastery: Strong
5. Miss 2 days → Plan auto-adjusts
6. Ask: "What is a binary search tree?" → RAG answer with citations

### Course 2: Thermodynamics (PHYS 301)
1. Upload textbook + lecture notes
2. Generate plan (10 hrs/week, 5 weeks to exam)
3. Quiz on Entropy → Score 45% → Mastery: Weak
4. System reschedules review sessions
5. View mastery map → See weak topics highlighted
6. Ask: "Explain the second law" → Answer cites textbook page 142

## 🛠️ Tech Stack

- **Frontend**: React.js, Tailwind CSS, PWA
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Vector Store**: FAISS (Python) or Chroma (Node.js)
- **AI/ML**: OpenAI API / HuggingFace Transformers
- **Deployment**: Vercel (frontend), Render/Railway (backend)

## 📁 Project Structure

```
studyplan-copilot/
├── frontend/          # React PWA application
├── backend/           # Express.js API server
├── docs/              # Documentation
└── README.md          # This file
```

See [Folder Structure](./docs/FOLDER_STRUCTURE.md) for detailed breakdown.

## 🔒 Safety & Constraints

- ✅ No verbatim textbook copying (paraphrase with citations)
- ✅ All answers include source citations
- ✅ Synthetic student profiles only (no real PII)
- ✅ Offline-first design with graceful degradation
- ✅ Simple, clean UI (hackathon-optimized)

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📝 License

MIT License - see [LICENSE](./LICENSE) file for details

## 🤝 Contributing

This is a hackathon submission. For improvements, please open an issue or submit a PR.

## 👥 Authors

Built by sri

## 🙏 Acknowledgments

- OpenAI for LLM APIs
- FAISS team for vector search
- React and Express communities

---

**Built by sri**

