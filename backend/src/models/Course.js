const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  courseId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  targetGrade: {
    type: String,
    enum: ['A', 'B', 'C'],
    default: 'B'
  },
  examDate: {
    type: Date,
    required: true
  },
  weeklyStudyHours: {
    type: Number,
    default: 8
  },
  materials: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Material'
  }],
  plan: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'StudyPlan'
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

module.exports = mongoose.model('Course', courseSchema);

