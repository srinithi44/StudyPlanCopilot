# Complete Folder Structure

Detailed breakdown of the StudyPlan Copilot project structure.

```
studyplan-copilot/
├── frontend/                          # React PWA Frontend
│   ├── public/
│   │   ├── index.html                 # Main HTML file
│   │   ├── manifest.json              # PWA configuration
│   │   └── service-worker.js          # Offline support (to be implemented)
│   │
│   ├── src/
│   │   ├── components/                # Reusable React components
│   │   │   ├── Dashboard.jsx          # Main dashboard component
│   │   │   ├── UploadMaterials.jsx    # Material upload interface
│   │   │   ├── StudyPlanView.jsx      # Week-by-week plan display
│   │   │   ├── SyllabusMastery.jsx    # Color-coded mastery map
│   │   │   ├── QuizModule.jsx         # Quiz interface
│   │   │   ├── ChatAssistant.jsx      # RAG Q&A interface
│   │   │   └── ProgressTracker.jsx   # Progress visualization
│   │   │
│   │   ├── pages/                     # Page components
│   │   │   ├── Home.jsx               # Dashboard/home page
│   │   │   ├── Course.jsx             # Individual course page
│   │   │   └── Settings.jsx           # Settings page
│   │   │
│   │   ├── hooks/                     # Custom React hooks
│   │   │   ├── useStudyPlan.js        # Study plan state management
│   │   │   ├── useMastery.js          # Mastery tracking hooks
│   │   │   └── useQuiz.js             # Quiz state management
│   │   │
│   │   ├── services/                  # API and utility services
│   │   │   ├── api.js                 # Axios instance and API calls
│   │   │   └── storage.js             # localStorage for offline
│   │   │
│   │   ├── styles/                    # Styling files
│   │   │   ├── index.css              # Global styles
│   │   │   └── tailwind.config.js     # Tailwind configuration
│   │   │
│   │   ├── App.jsx                    # Main app component
│   │   └── index.js                    # React entry point
│   │
│   ├── package.json                   # Frontend dependencies
│   └── .env.example                   # Environment variables template
│
├── backend/                           # Express.js Backend
│   ├── src/
│   │   ├── routes/                    # API route definitions
│   │   │   ├── courses.js             # Course management routes
│   │   │   ├── materials.js           # Material upload routes
│   │   │   ├── plans.js               # Study plan routes
│   │   │   ├── quizzes.js             # Quiz routes
│   │   │   ├── progress.js            # Progress tracking routes
│   │   │   └── chat.js                # RAG chat routes
│   │   │
│   │   ├── controllers/               # Request handlers
│   │   │   ├── courseController.js    # Course CRUD operations
│   │   │   ├── materialController.js  # Material processing
│   │   │   ├── planController.js      # Plan generation/updates
│   │   │   ├── quizController.js      # Quiz generation/evaluation
│   │   │   └── progressController.js  # Progress/mastery tracking
│   │   │
│   │   ├── services/                  # Business logic services
│   │   │   ├── ragService.js          # RAG pipeline implementation
│   │   │   ├── planningService.js     # Study plan algorithms
│   │   │   ├── quizService.js         # Quiz generation logic
│   │   │   ├── masteryService.js      # Mastery tracking algorithms
│   │   │   └── pdfProcessor.js       # PDF text extraction
│   │   │
│   │   ├── models/                    # MongoDB schemas
│   │   │   ├── Course.js              # Course model
│   │   │   ├── StudyPlan.js           # Study plan model
│   │   │   ├── Quiz.js                # Quiz models
│   │   │   ├── Progress.js            # Progress/mastery models
│   │   │   └── Material.js            # Material model
│   │   │
│   │   ├── middleware/                # Express middleware
│   │   │   ├── auth.js                # Authentication (optional)
│   │   │   └── errorHandler.js        # Error handling
│   │   │
│   │   ├── utils/                     # Utility functions
│   │   │   ├── logger.js              # Logging utilities
│   │   │   └── validators.js          # Input validation
│   │   │
│   │   ├── config/                    # Configuration files
│   │   │   └── database.js            # MongoDB connection
│   │   │
│   │   └── server.js                  # Express app entry point
│   │
│   ├── package.json                   # Backend dependencies
│   ├── .env.example                   # Environment variables template
│   └── README.md                      # Backend-specific README
│
├── docs/                              # Documentation
│   ├── API_SPEC.md                    # Complete API documentation
│   ├── RAG_PIPELINE.md                # RAG implementation details
│   ├── ALGORITHMS.md                  # Algorithm explanations
│   ├── DEPLOYMENT.md                  # Deployment guide
│   ├── UI_SCREENS.md                  # UI screen descriptions
│   ├── DEMO_FLOWS.md                  # Demo user journeys
│   └── FOLDER_STRUCTURE.md            # This file
│
└── README.md                          # Main project README
```

## File Descriptions

### Frontend Files

**Components:**
- `Dashboard.jsx`: Main dashboard showing courses and today's tasks
- `UploadMaterials.jsx`: File upload interface with drag-and-drop
- `StudyPlanView.jsx`: Week-by-week plan visualization
- `SyllabusMastery.jsx`: Color-coded mastery map component
- `QuizModule.jsx`: Quiz taking interface with timer
- `ChatAssistant.jsx`: RAG-powered Q&A chat interface
- `ProgressTracker.jsx`: Progress visualization and statistics

**Pages:**
- `Home.jsx`: Landing page with course list
- `Course.jsx`: Individual course detail page
- `Settings.jsx`: User settings and preferences

**Services:**
- `api.js`: Centralized API client using Axios
- `storage.js`: LocalStorage wrapper for offline support

### Backend Files

**Routes:**
- Define API endpoints and map to controllers

**Controllers:**
- Handle HTTP requests/responses
- Validate input
- Call services
- Return JSON responses

**Services:**
- `ragService.js`: RAG pipeline (embeddings, retrieval, synthesis)
- `planningService.js`: Study plan generation algorithms
- `quizService.js`: Quiz generation and evaluation
- `masteryService.js`: Mastery tracking and EMA calculations
- `pdfProcessor.js`: PDF text extraction and chunking

**Models:**
- MongoDB Mongoose schemas
- Define data structure and validation

## Key Implementation Files

### Critical for Core Features

1. **RAG Pipeline**: `backend/src/services/ragService.js`
2. **Study Planning**: `backend/src/services/planningService.js`
3. **Quiz Generation**: `backend/src/controllers/quizController.js`
4. **Mastery Tracking**: `backend/src/models/Progress.js` + `masteryService.js`
5. **PDF Processing**: `backend/src/services/pdfProcessor.js`

### Frontend Core

1. **API Client**: `frontend/src/services/api.js`
2. **Dashboard**: `frontend/src/pages/Home.jsx`
3. **Plan View**: `frontend/src/components/StudyPlanView.jsx`
4. **Mastery Map**: `frontend/src/components/SyllabusMastery.jsx`

## Dependencies Overview

### Backend
- `express`: Web framework
- `mongoose`: MongoDB ODM
- `openai`: OpenAI API client
- `chromadb`: Vector database (or FAISS via Python)
- `pdf-parse`: PDF text extraction
- `multer`: File upload handling

### Frontend
- `react`: UI framework
- `react-router-dom`: Routing
- `axios`: HTTP client
- `tailwindcss`: Styling

## Environment Files

Both frontend and backend have `.env.example` files showing required environment variables. Copy to `.env` and fill in values.

## Next Steps for Implementation

1. Complete remaining controller implementations
2. Add authentication middleware (optional for hackathon)
3. Implement frontend components (Dashboard, StudyPlanView, etc.)
4. Add error boundaries and loading states
5. Implement PWA service worker
6. Add unit tests for critical algorithms
7. Set up CI/CD for deployment

