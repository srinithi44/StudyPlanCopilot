# API Specification

**Base URL**: `http://localhost:5000/api` (development)  
**Production**: `https://your-backend.railway.app/api`

All endpoints return JSON. Use `Content-Type: application/json` for POST/PUT requests.

---

## Authentication

Currently, the API uses simple session-based auth for hackathon purposes. In production, implement JWT tokens.

---

## Course Management

### Create Course
```http
POST /courses
Content-Type: application/json

{
  "name": "Data Structures",
  "description": "CS 201 - Introduction to Data Structures",
  "targetGrade": "A",
  "examDate": "2024-12-15",
  "weeklyStudyHours": 8
}
```

**Response:**
```json
{
  "courseId": "507f1f77bcf86cd799439011",
  "name": "Data Structures",
  "createdAt": "2024-11-20T10:00:00Z"
}
```

### Get Course
```http
GET /courses/:courseId
```

**Response:**
```json
{
  "courseId": "507f1f77bcf86cd799439011",
  "name": "Data Structures",
  "materials": [
    {
      "materialId": "507f1f77bcf86cd799439012",
      "fileName": "syllabus.pdf",
      "type": "syllabus"
    }
  ],
  "plan": {
    "planId": "507f1f77bcf86cd799439013",
    "weeks": 3
  },
  "mastery": {
    "overallProgress": 65,
    "topicsStrong": 5,
    "topicsMedium": 3,
    "topicsWeak": 1
  }
}
```

### Delete Course
```http
DELETE /courses/:courseId
```

**Response:**
```json
{
  "success": true
}
```

---

## Material Upload & Processing

### Upload Material
```http
POST /materials/upload
Content-Type: multipart/form-data

FormData:
  - courseId: string
  - file: File (PDF)
  - type: "syllabus" | "notes" | "textbook" | "exam"
```

**Response:**
```json
{
  "materialId": "507f1f77bcf86cd799439014",
  "fileName": "lecture_notes_week1.pdf",
  "pageCount": 15,
  "embeddingStatus": "processing",
  "uploadedAt": "2024-11-20T10:05:00Z"
}
```

### Get Course Materials
```http
GET /materials/:courseId
```

**Response:**
```json
[
  {
    "materialId": "507f1f77bcf86cd799439014",
    "fileName": "lecture_notes_week1.pdf",
    "type": "notes",
    "uploadedAt": "2024-11-20T10:05:00Z",
    "pages": 15
  }
]
```

### Delete Material
```http
DELETE /materials/:materialId
```

---

## Study Plan Generation & Management

### Generate Study Plan
```http
POST /plans/generate
Content-Type: application/json

{
  "courseId": "507f1f77bcf86cd799439011",
  "startDate": "2024-11-20",
  "weeklyHours": 8,
  "targetGrade": "A"
}
```

**Response:**
```json
{
  "planId": "507f1f77bcf86cd799439013",
  "courseId": "507f1f77bcf86cd799439011",
  "weeks": [
    {
      "weekNum": 1,
      "startDate": "2024-11-20",
      "endDate": "2024-11-26",
      "topics": [
        {
          "name": "Arrays & Lists",
          "hours": 2,
          "priority": "high"
        }
      ],
      "dailyTasks": [
        {
          "taskId": "task_001",
          "date": "2024-11-20",
          "description": "Read Ch 1 - Arrays",
          "duration": 60,
          "type": "reading"
        }
      ]
    }
  ],
  "currentWeek": 1,
  "nextTask": {
    "taskId": "task_001",
    "description": "Read Ch 1 - Arrays"
  }
}
```

### Get Study Plan
```http
GET /plans/:planId
```

### Update Study Plan
```http
PUT /plans/:planId/update
Content-Type: application/json

{
  "reason": "missed_day" | "low_quiz" | "manual",
  "adjustments": {
    "missedDays": 2,
    "affectedTopics": ["Arrays & Lists"]
  }
}
```

**Response:**
```json
{
  "updatedPlan": { ... },
  "changes": [
    {
      "topic": "Arrays & Lists",
      "action": "Rescheduled to Week 1, Day 3"
    }
  ]
}
```

### Mark Task Complete
```http
POST /plans/:planId/mark-complete
Content-Type: application/json

{
  "taskId": "task_001",
  "completedAt": "2024-11-20T14:30:00Z"
}
```

---

## Quiz Generation & Submission

### Generate Quiz
```http
POST /quizzes/generate
Content-Type: application/json

{
  "courseId": "507f1f77bcf86cd799439011",
  "topicId": "arrays_lists",
  "difficulty": "medium",
  "questionCount": 5
}
```

**Response:**
```json
{
  "quizId": "507f1f77bcf86cd799439015",
  "topic": "Arrays & Lists",
  "difficulty": "medium",
  "questions": [
    {
      "id": "q_001",
      "text": "What is the time complexity of accessing an element in an array?",
      "type": "mcq",
      "options": [
        "O(1)",
        "O(n)",
        "O(log n)",
        "O(n²)"
      ]
    }
  ],
  "timeLimit": 150
}
```

### Submit Quiz
```http
POST /quizzes/:quizId/submit
Content-Type: application/json

{
  "answers": [
    {
      "questionId": "q_001",
      "selectedAnswer": "O(1)"
    }
  ]
}
```

**Response:**
```json
{
  "score": 4,
  "percentage": 80,
  "mastery": {
    "topic": "Arrays & Lists",
    "level": "strong"
  },
  "feedback": [
    {
      "questionId": "q_001",
      "correct": true,
      "explanation": "Array access is O(1) because elements are stored contiguously in memory."
    }
  ]
}
```

### Get Quiz History
```http
GET /quizzes/:courseId/history
```

**Response:**
```json
[
  {
    "quizId": "507f1f77bcf86cd799439015",
    "topic": "Arrays & Lists",
    "score": 80,
    "date": "2024-11-20T15:00:00Z",
    "mastery": "strong"
  }
]
```

---

## Progress & Mastery Tracking

### Get Progress
```http
GET /progress/:courseId
```

**Response:**
```json
{
  "courseId": "507f1f77bcf86cd799439011",
  "topics": [
    {
      "name": "Arrays & Lists",
      "mastery": "strong",
      "quizzesAttempted": 2,
      "avgScore": 86,
      "lastQuizzed": "2024-11-20T15:00:00Z"
    }
  ],
  "overallProgress": 65
}
```

### Get Mastery Map
```http
GET /mastery/:courseId/map
```

**Response:**
```json
{
  "syllabusTopic": [
    {
      "name": "Arrays & Lists",
      "unit": "Unit 1: Fundamentals"
    }
  ],
  "colorCoded": {
    "strong": ["Arrays & Lists", "Stacks & Queues"],
    "medium": ["Linked Lists"],
    "weak": ["Balanced Trees"],
    "unstarted": ["Heaps"]
  }
}
```

### Update Topic Mastery
```http
PUT /progress/:courseId/topic/:topicId
Content-Type: application/json

{
  "mastery": "strong" | "medium" | "weak",
  "reason": "quiz_score_above_80"
}
```

---

## RAG Chat & Question Answering

### Ask Question
```http
POST /chat/ask
Content-Type: application/json

{
  "courseId": "507f1f77bcf86cd799439011",
  "question": "What is a binary search tree?",
  "context": "optional_context_string"
}
```

**Response:**
```json
{
  "answer": "A binary search tree (BST) is a binary tree data structure where each node has at most two children, and the left subtree contains values less than the node, while the right subtree contains values greater than the node.",
  "citations": [
    {
      "source": "lecture_notes_week1.pdf",
      "page": 5,
      "excerpt": "Binary search trees are hierarchical data structures..."
    },
    {
      "source": "textbook_ch3.pdf",
      "page": 42,
      "excerpt": "BSTs enable efficient search operations..."
    }
  ],
  "confidence": "high"
}
```

### Get Chat History
```http
GET /chat/history/:courseId
```

**Response:**
```json
[
  {
    "id": "chat_001",
    "question": "What is a binary search tree?",
    "answer": "...",
    "citations": [...],
    "timestamp": "2024-11-20T16:00:00Z"
  }
]
```

---

## Error Responses

All errors follow this format:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {}
  }
}
```

**Common Error Codes:**
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

---

## Rate Limiting

For hackathon purposes, rate limiting is disabled. In production, implement:
- 100 requests/minute per IP
- 1000 requests/hour per user

