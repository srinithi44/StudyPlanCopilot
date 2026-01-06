const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  taskId: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  duration: {
    type: Number, // in minutes
    required: true
  },
  type: {
    type: String,
    enum: ['reading', 'practice', 'quiz', 'review'],
    default: 'reading'
  },
  completed: {
    type: Boolean,
    default: false
  },
  completedAt: {
    type: Date
  }
});

const topicSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  hours: {
    type: Number,
    required: true
  },
  priority: {
    type: String,
    enum: ['high', 'medium', 'low'],
    default: 'medium'
  }
});

const weekSchema = new mongoose.Schema({
  weekNum: {
    type: Number,
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  topics: [topicSchema],
  dailyTasks: [taskSchema]
});

const studyPlanSchema = new mongoose.Schema({
  planId: {
    type: String,
    required: true,
    unique: true
  },
  courseId: {
    type: String,
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  weeklyHours: {
    type: Number,
    required: true
  },
  targetGrade: {
    type: String,
    enum: ['A', 'B', 'C']
  },
  weeks: [weekSchema],
  currentWeek: {
    type: Number,
    default: 1
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('StudyPlan', studyPlanSchema);

