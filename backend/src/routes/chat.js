const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');

// Ask question
router.post('/ask', chatController.askQuestion);

// Get chat history
router.get('/history/:courseId', chatController.getChatHistory);

module.exports = router;

