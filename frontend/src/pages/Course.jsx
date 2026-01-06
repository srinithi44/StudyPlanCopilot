import React from 'react';
import { useParams, Link } from 'react-router-dom';

function Course() {
  const { courseId } = useParams();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link to="/" className="text-blue-600 hover:text-blue-800">← Back</Link>
          <h1 className="text-2xl font-bold mt-2">Course Details</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <p>Course ID: {courseId}</p>
        <p className="text-gray-600">Course page implementation coming soon...</p>
      </main>
    </div>
  );
}

export default Course;

