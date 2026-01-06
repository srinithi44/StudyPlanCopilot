const express = require('express');
const router = express.Router();
const progressController = require('../controllers/progressController');

// Get progress
router.get('/:courseId', progressController.getProgress);

// Get mastery map
router.get('/:courseId/map', progressController.getMasteryMap);

// Update topic mastery
router.put('/:courseId/topic/:topicId', progressController.updateTopicMastery);

module.exports = router;

