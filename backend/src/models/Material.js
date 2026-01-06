const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
  materialId: {
    type: String,
    required: true,
    unique: true
  },
  courseId: {
    type: String,
    required: true
  },
  fileName: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['syllabus', 'notes', 'textbook', 'exam'],
    default: 'notes'
  },
  pageCount: {
    type: Number,
    default: 0
  },
  embeddingStatus: {
    type: String,
    enum: ['processing', 'processed', 'failed'],
    default: 'processing'
  },
  uploadedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Material', materialSchema);

