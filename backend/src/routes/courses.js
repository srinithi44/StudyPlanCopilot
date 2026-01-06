const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');

// Create course
router.post('/', courseController.createCourse);

// Get course
router.get('/:courseId', courseController.getCourse);

// Delete course
router.delete('/:courseId', courseController.deleteCourse);

module.exports = router;

