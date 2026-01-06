const Course = require('../models/Course');
const { v4: uuidv4 } = require('uuid');

exports.createCourse = async (req, res) => {
  try {
    const { name, description, targetGrade, examDate, weeklyStudyHours } = req.body;
    
    const course = new Course({
      courseId: uuidv4(),
      name,
      description,
      targetGrade,
      examDate: new Date(examDate),
      weeklyStudyHours: weeklyStudyHours || 8,
      materials: []
    });
    
    await course.save();
    
    res.status(201).json({
      courseId: course.courseId,
      name: course.name,
      createdAt: course.createdAt
    });
  } catch (error) {
    res.status(400).json({
      error: {
        code: 'COURSE_CREATION_ERROR',
        message: error.message
      }
    });
  }
};

exports.getCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findOne({ courseId }).populate('materials');
    
    if (!course) {
      return res.status(404).json({
        error: {
          code: 'COURSE_NOT_FOUND',
          message: 'Course not found'
        }
      });
    }
    
    res.json(course);
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'FETCH_ERROR',
        message: error.message
      }
    });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    await Course.findOneAndDelete({ courseId });
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'DELETE_ERROR',
        message: error.message
      }
    });
  }
};

