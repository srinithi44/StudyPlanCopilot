const express = require('express');
const router = express.Router();
const planController = require('../controllers/planController');

// Generate study plan
router.post('/generate', planController.generatePlan);

// Get study plan
router.get('/:planId', planController.getPlan);

// Update study plan
router.put('/:planId/update', planController.updatePlan);

// Mark task complete
router.post('/:planId/mark-complete', planController.markTaskComplete);

module.exports = router;

