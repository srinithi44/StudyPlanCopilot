const ragService = require('../services/ragService');
const { v4: uuidv4 } = require('uuid');

// In-memory chat history (use database in production)
const chatHistory = {};

exports.askQuestion = async (req, res) => {
  try {
    const { courseId, question, context } = req.body;
    
    const response = await ragService.answerQuestion(courseId, question);
    
    // Store in history
    if (!chatHistory[courseId]) {
      chatHistory[courseId] = [];
    }
    
    const chatEntry = {
      id: uuidv4(),
      question,
      answer: response.answer,
      citations: response.citations,
      timestamp: new Date()
    };
    
    chatHistory[courseId].push(chatEntry);
    
    res.json({
      ...response,
      id: chatEntry.id,
      timestamp: chatEntry.timestamp
    });
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'CHAT_ERROR',
        message: error.message
      }
    });
  }
};

exports.getChatHistory = (req, res) => {
  try {
    const { courseId } = req.params;
    const history = chatHistory[courseId] || [];
    res.json(history);
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'FETCH_ERROR',
        message: error.message
      }
    });
  }
};

