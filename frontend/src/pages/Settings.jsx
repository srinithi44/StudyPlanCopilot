import React from 'react';
import { Link } from 'react-router-dom';

function Settings() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link to="/" className="text-blue-600 hover:text-blue-800">← Back</Link>
          <h1 className="text-2xl font-bold mt-2">Settings</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Settings</h2>
          <p className="text-gray-600">Settings page implementation coming soon...</p>
        </div>
      </main>
    </div>
  );
}

export default Settings;

