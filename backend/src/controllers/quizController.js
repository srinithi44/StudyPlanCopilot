const { Quiz, QuizResult } = require('../models/Quiz');
const { Progress, MasteryRecord } = require('../models/Progress');
const ragService = require('../services/ragService');
const OpenAI = require('openai');
const { v4: uuidv4 } = require('uuid');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

exports.generateQuiz = async (req, res) => {
  try {
    const { courseId, topicId, difficulty, questionCount } = req.body;
    const topic = topicId; // Simplified
    
    // Retrieve topic content
    const retrieved = await ragService.retrieve(courseId, topic, 10);
    const context = retrieved.map(r => r.text).join('\n');
    
    // Generate questions
    const questions = [];
    for (let i = 0; i < questionCount; i++) {
      const qType = i % 2 === 0 ? 'mcq' : 'short_answer';
      const question = await generateQuestion(context, qType, difficulty);
      questions.push(question);
    }
    
    const quiz = new Quiz({
      quizId: uuidv4(),
      courseId,
      topic,
      difficulty: difficulty || 'medium',
      questions,
      timeLimit: 30 * questionCount
    });
    
    await quiz.save();
    
    res.status(201).json(quiz);
  } catch (error) {
    res.status(500).json({
      error: { code: 'QUIZ_GENERATION_ERROR', message: error.message }
    });
  }
};

async function generateQuestion(context, type, difficulty) {
  const prompt = type === 'mcq'
    ? `Generate a ${difficulty} multiple choice question based on: ${context}\nFormat: QUESTION: [text]\nA) [option]\nB) [option]\nC) [option]\nD) [option]\nANSWER: [letter]\nEXPLANATION: [text]`
    : `Generate a ${difficulty} short answer question based on: ${context}\nFormat: QUESTION: [text]\nSAMPLE_ANSWER: [text]`;
  
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 300
    });
    
    const text = response.choices[0].message.content;
    return parseQuestion(text, type);
  } catch (error) {
    // Fallback question
    return {
      id: uuidv4(),
      text: `Sample ${type} question about the topic?`,
      type,
      options: type === 'mcq' ? ['Option A', 'Option B', 'Option C', 'Option D'] : [],
      correctAnswer: type === 'mcq' ? 'A' : 'Sample answer',
      explanation: 'Sample explanation',
      difficulty
    };
  }
}

function parseQuestion(text, type) {
  // Simple parsing - in production, use more robust parsing
  const lines = text.split('\n');
  const question = { id: uuidv4(), type, difficulty: 'medium' };
  
  if (type === 'mcq') {
    question.text = lines.find(l => l.startsWith('QUESTION:'))?.replace('QUESTION:', '').trim() || 'Sample question';
    question.options = ['A', 'B', 'C', 'D'].map(letter => {
      const line = lines.find(l => l.startsWith(`${letter})`));
      return line ? line.replace(`${letter})`, '').trim() : `Option ${letter}`;
    });
    question.correctAnswer = lines.find(l => l.startsWith('ANSWER:'))?.replace('ANSWER:', '').trim() || 'A';
    question.explanation = lines.find(l => l.startsWith('EXPLANATION:'))?.replace('EXPLANATION:', '').trim() || 'Explanation';
  } else {
    question.text = lines.find(l => l.startsWith('QUESTION:'))?.replace('QUESTION:', '').trim() || 'Sample question';
    question.sampleAnswer = lines.find(l => l.startsWith('SAMPLE_ANSWER:'))?.replace('SAMPLE_ANSWER:', '').trim() || 'Sample answer';
  }
  
  return question;
}

exports.submitQuiz = async (req, res) => {
  try {
    const { quizId } = req.params;
    const { answers } = req.body;
    
    const quiz = await Quiz.findOne({ quizId });
    if (!quiz) {
      return res.status(404).json({
        error: { code: 'QUIZ_NOT_FOUND', message: 'Quiz not found' }
      });
    }
    
    let score = 0;
    const feedback = [];
    
    answers.forEach(answer => {
      const question = quiz.questions.find(q => q.id === answer.questionId);
      if (!question) return;
      
      const isCorrect = question.type === 'mcq'
        ? answer.selectedAnswer === question.correctAnswer
        : true; // Simplified for short answer
      
      if (isCorrect) score++;
      
      feedback.push({
        questionId: question.id,
        correct: isCorrect,
        explanation: question.explanation || ''
      });
    });
    
    const percentage = (score / answers.length) * 100;
    const mastery = percentage >= 80 ? 'strong' : percentage >= 60 ? 'medium' : 'weak';
    
    // Save result
    const result = new QuizResult({
      quizId,
      courseId: quiz.courseId,
      topic: quiz.topic,
      score,
      percentage,
      mastery,
      answers
    });
    await result.save();
    
    // Update mastery
    await updateMastery(quiz.courseId, quiz.topic, percentage);
    
    res.json({
      score,
      percentage,
      mastery: { topic: quiz.topic, level: mastery },
      feedback
    });
  } catch (error) {
    res.status(500).json({
      error: { code: 'SUBMIT_ERROR', message: error.message }
    });
  }
};

async function updateMastery(courseId, topic, score) {
  const history = await MasteryRecord.find({ courseId, topic }).sort({ date: -1 });
  
  const alpha = 0.3;
  const previousEMA = history.length > 0 ? history[0].ema : score;
  const ema = (alpha * score) + ((1 - alpha) * previousEMA);
  
  const mastery = ema >= 80 ? 'strong' : ema >= 60 ? 'medium' : 'weak';
  
  const record = new MasteryRecord({
    courseId,
    topic,
    score,
    ema,
    mastery,
    attemptNumber: history.length + 1
  });
  
  await record.save();
}

exports.getQuizHistory = async (req, res) => {
  try {
    const { courseId } = req.params;
    const history = await QuizResult.find({ courseId }).sort({ submittedAt: -1 });
    res.json(history);
  } catch (error) {
    res.status(500).json({
      error: { code: 'FETCH_ERROR', message: error.message }
    });
  }
};

