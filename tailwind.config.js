/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Arial'],
      },
      boxShadow: {
        premium: '0 24px 70px rgba(15, 23, 42, 0.12)',
        glow: '0 22px 65px rgba(37, 99, 235, 0.25)',
      },
      backgroundImage: {
        mesh: 'radial-gradient(circle at 12% 15%, rgba(37,99,235,.18), transparent 28%), radial-gradient(circle at 88% 12%, rgba(16,185,129,.18), transparent 28%), linear-gradient(135deg, #f8fafc 0%, #eef6ff 48%, #ecfdf5 100%)',
      },
    },
  },
  plugins: [],
};
