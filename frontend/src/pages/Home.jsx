import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createCourse, getCourse } from '../services/api';

function Home() {
  const [courses, setCourses] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newCourse, setNewCourse] = useState({
    name: '',
    description: '',
    targetGrade: 'B',
    examDate: '',
    weeklyStudyHours: 8
  });

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      const response = await createCourse(newCourse);
      setCourses([...courses, response.data]);
      setShowCreateModal(false);
      setNewCourse({
        name: '',
        description: '',
        targetGrade: 'B',
        examDate: '',
        weeklyStudyHours: 8
      });
    } catch (error) {
      console.error('Error creating course:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">StudyPlan Copilot</h1>
          <Link to="/settings" className="text-gray-600 hover:text-gray-900">
            Settings
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome, Alex! 👋</h2>
          <p className="text-gray-600">Manage your courses and study plans</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {courses.map((course) => (
            <div key={course.courseId} className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-semibold mb-2">{course.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{course.description}</p>
              <Link
                to={`/course/${course.courseId}`}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                View Course →
              </Link>
            </div>
          ))}
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          + Add Course
        </button>

        {showCreateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full">
              <h2 className="text-2xl font-bold mb-4">Create New Course</h2>
              <form onSubmit={handleCreateCourse}>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Course Name</label>
                  <input
                    type="text"
                    value={newCourse.name}
                    onChange={(e) => setNewCourse({ ...newCourse, name: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <textarea
                    value={newCourse.description}
                    onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                    rows="3"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Target Grade</label>
                  <select
                    value={newCourse.targetGrade}
                    onChange={(e) => setNewCourse({ ...newCourse, targetGrade: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Exam Date</label>
                  <input
                    type="date"
                    value={newCourse.examDate}
                    onChange={(e) => setNewCourse({ ...newCourse, examDate: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Weekly Study Hours</label>
                  <input
                    type="number"
                    value={newCourse.weeklyStudyHours}
                    onChange={(e) => setNewCourse({ ...newCourse, weeklyStudyHours: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 border rounded-lg"
                    min="1"
                    max="40"
                    required
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                  >
                    Create
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Home;

