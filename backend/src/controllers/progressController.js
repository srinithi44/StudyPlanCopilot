const { Progress, MasteryRecord } = require('../models/Progress');

exports.getProgress = async (req, res) => {
  try {
    const { courseId } = req.params;
    
    let progress = await Progress.findOne({ courseId });
    
    if (!progress) {
      progress = new Progress({ courseId, topics: [], overallProgress: 0 });
      await progress.save();
    }
    
    res.json(progress);
  } catch (error) {
    res.status(500).json({
      error: { code: 'FETCH_ERROR', message: error.message }
    });
  }
};

exports.getMasteryMap = async (req, res) => {
  try {
    const { courseId } = req.params;
    
    const records = await MasteryRecord.find({ courseId }).sort({ date: -1 });
    const latestByTopic = {};
    
    records.forEach(record => {
      if (!latestByTopic[record.topic]) {
        latestByTopic[record.topic] = record;
      }
    });
    
    const colorCoded = {
      strong: [],
      medium: [],
      weak: [],
      unstarted: []
    };
    
    Object.values(latestByTopic).forEach(record => {
      colorCoded[record.mastery].push({
        name: record.topic,
        mastery: record.mastery,
        score: record.score
      });
    });
    
    res.json({
      syllabusTopic: Object.keys(latestByTopic).map(name => ({ name })),
      colorCoded
    });
  } catch (error) {
    res.status(500).json({
      error: { code: 'FETCH_ERROR', message: error.message }
    });
  }
};

exports.updateTopicMastery = async (req, res) => {
  try {
    const { courseId, topicId } = req.params;
    const { mastery, reason } = req.body;
    
    // Update or create mastery record
    const record = new MasteryRecord({
      courseId,
      topic: topicId,
      score: mastery === 'strong' ? 85 : mastery === 'medium' ? 70 : 50,
      ema: mastery === 'strong' ? 85 : mastery === 'medium' ? 70 : 50,
      mastery,
      attemptNumber: 1
    });
    
    await record.save();
    
    res.json({
      updated: true,
      affectedTasks: []
    });
  } catch (error) {
    res.status(500).json({
      error: { code: 'UPDATE_ERROR', message: error.message }
    });
  }
};

