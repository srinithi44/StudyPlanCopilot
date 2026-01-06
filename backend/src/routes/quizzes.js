const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quizController');

// Generate quiz
router.post('/generate', quizController.generateQuiz);

// Submit quiz
router.post('/:quizId/submit', quizController.submitQuiz);

// Get quiz history
router.get('/:courseId/history', quizController.getQuizHistory);

module.exports = router;

