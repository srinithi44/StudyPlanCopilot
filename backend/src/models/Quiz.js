const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true
  },
  text: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['mcq', 'short_answer', 'tf'],
    required: true
  },
  options: [String], // For MCQ
  correctAnswer: {
    type: String
  },
  explanation: {
    type: String
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard']
  }
});

const quizSchema = new mongoose.Schema({
  quizId: {
    type: String,
    required: true,
    unique: true
  },
  courseId: {
    type: String,
    required: true
  },
  topic: {
    type: String,
    required: true
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  questions: [questionSchema],
  timeLimit: {
    type: Number, // in minutes
    default: 30
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const quizResultSchema = new mongoose.Schema({
  quizId: {
    type: String,
    required: true
  },
  courseId: {
    type: String,
    required: true
  },
  topic: {
    type: String,
    required: true
  },
  score: {
    type: Number,
    required: true
  },
  percentage: {
    type: Number,
    required: true
  },
  mastery: {
    type: String,
    enum: ['strong', 'medium', 'weak'],
    required: true
  },
  answers: [{
    questionId: String,
    selectedAnswer: String,
    correct: Boolean
  }],
  submittedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = {
  Quiz: mongoose.model('Quiz', quizSchema),
  QuizResult: mongoose.model('QuizResult', quizResultSchema)
};

