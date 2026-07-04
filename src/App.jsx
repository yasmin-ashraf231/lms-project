import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import CourseExplorer from './pages/CourseExplorer';
import CourseDetails from './pages/CourseDetails';
import LearningArena from './pages/LearningArena';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

export default function App() {
  // Theme State Management
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('lms_theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('lms_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <Router>
      <div className="min-vh-100 d-flex flex-column">
        {/* Top Navigation */}
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        {/* Main Content Area */}
        <main className="flex-grow-1">
          <Routes>
            {/* Core Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            
            {/* Course & Learning Routes */}
            <Route path="/courses" element={<CourseExplorer />} />
            <Route path="/course/:id" element={<CourseDetails />} />
            <Route path="/learn/:id" element={<LearningArena />} />
            
            {/* User Routes */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            
            {/* 404 Catch-All */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        {/* Bottom Footer */}
        <Footer />
      </div>
    </Router>
  );
}