import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Courses
export const createCourse = (data) => api.post('/courses', data);
export const getCourse = (courseId) => api.get(`/courses/${courseId}`);
export const deleteCourse = (courseId) => api.delete(`/courses/${courseId}`);

// Materials
export const uploadMaterial = (courseId, file, type) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('courseId', courseId);
  formData.append('type', type);
  return api.post('/materials/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const getMaterials = (courseId) => api.get(`/materials/${courseId}`);
export const deleteMaterial = (materialId) => api.delete(`/materials/${materialId}`);

// Plans
export const generatePlan = (data) => api.post('/plans/generate', data);
export const getPlan = (planId) => api.get(`/plans/${planId}`);
export const updatePlan = (planId, data) => api.put(`/plans/${planId}/update`, data);
export const markTaskComplete = (planId, data) => api.post(`/plans/${planId}/mark-complete`, data);

// Quizzes
export const generateQuiz = (data) => api.post('/quizzes/generate', data);
export const submitQuiz = (quizId, data) => api.post(`/quizzes/${quizId}/submit`, data);
export const getQuizHistory = (courseId) => api.get(`/quizzes/${courseId}/history`);

// Progress
export const getProgress = (courseId) => api.get(`/progress/${courseId}`);
export const getMasteryMap = (courseId) => api.get(`/progress/${courseId}/map`);
export const updateTopicMastery = (courseId, topicId, data) => 
  api.put(`/progress/${courseId}/topic/${topicId}`, data);

// Chat
export const askQuestion = (data) => api.post('/chat/ask', data);
export const getChatHistory = (courseId) => api.get(`/chat/history/${courseId}`);

export default api;

