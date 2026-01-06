const mongoose = require('mongoose');

const masteryRecordSchema = new mongoose.Schema({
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
  ema: {
    type: Number, // Exponential Moving Average
    required: true
  },
  mastery: {
    type: String,
    enum: ['strong', 'medium', 'weak'],
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  attemptNumber: {
    type: Number,
    default: 1
  }
});

const progressSchema = new mongoose.Schema({
  courseId: {
    type: String,
    required: true,
    unique: true
  },
  topics: [{
    name: {
      type: String,
      required: true
    },
    mastery: {
      type: String,
      enum: ['strong', 'medium', 'weak', 'unstarted'],
      default: 'unstarted'
    },
    quizzesAttempted: {
      type: Number,
      default: 0
    },
    avgScore: {
      type: Number,
      default: 0
    },
    lastQuizzed: {
      type: Date
    }
  }],
  overallProgress: {
    type: Number,
    default: 0
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = {
  Progress: mongoose.model('Progress', progressSchema),
  MasteryRecord: mongoose.model('MasteryRecord', masteryRecordSchema)
};

