const StudyPlan = require('../models/StudyPlan');
const planningService = require('../services/planningService');
const { v4: uuidv4 } = require('uuid');

exports.generatePlan = async (req, res) => {
  try {
    const { courseId, startDate, weeklyHours, targetGrade } = req.body;
    
    // In production, fetch syllabus from materials
    const syllabus = "Sample syllabus content"; // Placeholder
    
    const planData = planningService.generatePlan(
      syllabus,
      weeklyHours,
      targetGrade,
      new Date(), // examDate - should come from course
      startDate
    );
    
    const plan = new StudyPlan({
      ...planData,
      courseId,
      startDate: new Date(startDate),
      weeklyHours,
      targetGrade
    });
    
    await plan.save();
    
    res.status(201).json(plan);
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'PLAN_GENERATION_ERROR',
        message: error.message
      }
    });
  }
};

exports.getPlan = async (req, res) => {
  try {
    const { planId } = req.params;
    const plan = await StudyPlan.findOne({ planId });
    
    if (!plan) {
      return res.status(404).json({
        error: { code: 'PLAN_NOT_FOUND', message: 'Plan not found' }
      });
    }
    
    res.json(plan);
  } catch (error) {
    res.status(500).json({
      error: { code: 'FETCH_ERROR', message: error.message }
    });
  }
};

exports.updatePlan = async (req, res) => {
  try {
    const { planId } = req.params;
    const { reason, adjustments } = req.body;
    
    const plan = await StudyPlan.findOne({ planId });
    if (!plan) {
      return res.status(404).json({
        error: { code: 'PLAN_NOT_FOUND', message: 'Plan not found' }
      });
    }
    
    let updatedPlan = plan;
    
    if (reason === 'missed_day') {
      updatedPlan = planningService.updatePlanOnMissedDays(
        plan,
        adjustments.missedDays || 0,
        plan.currentWeek
      );
    }
    
    updatedPlan.updatedAt = new Date();
    await updatedPlan.save();
    
    res.json({
      updatedPlan,
      changes: [{ topic: 'Updated', action: 'Plan adjusted' }]
    });
  } catch (error) {
    res.status(500).json({
      error: { code: 'UPDATE_ERROR', message: error.message }
    });
  }
};

exports.markTaskComplete = async (req, res) => {
  try {
    const { planId } = req.params;
    const { taskId, completedAt } = req.body;
    
    const plan = await StudyPlan.findOne({ planId });
    if (!plan) {
      return res.status(404).json({
        error: { code: 'PLAN_NOT_FOUND', message: 'Plan not found' }
      });
    }
    
    // Find and mark task complete
    plan.weeks.forEach(week => {
      week.dailyTasks.forEach(task => {
        if (task.taskId === taskId) {
          task.completed = true;
          task.completedAt = completedAt ? new Date(completedAt) : new Date();
        }
      });
    });
    
    await plan.save();
    
    res.json({ success: true, nextTask: null });
  } catch (error) {
    res.status(500).json({
      error: { code: 'UPDATE_ERROR', message: error.message }
    });
  }
};

