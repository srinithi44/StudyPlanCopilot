/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'mastery-strong': '#10B981',
        'mastery-medium': '#F59E0B',
        'mastery-weak': '#EF4444',
        'mastery-unstarted': '#6B7280',
      },
    },
  },
  plugins: [],
}

