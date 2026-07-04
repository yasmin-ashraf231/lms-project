import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockUser } from '../data';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student' // default role for registration
  });
  
  const navigate = useNavigate();

  const handleToggle = () => {
    setIsLogin(!isLogin);
    // Reset form when toggling
    setFormData({ name: '', email: '', password: '', role: 'student' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Fake Authentication Logic
    let authenticatedUser;

    if (isLogin) {
      // For mock login, we just attach the email they typed to our mock data
      authenticatedUser = { ...mockUser, email: formData.email };
    } else {
      // For mock registration, we build a new user object
      authenticatedUser = {
        name: formData.name,
        email: formData.email,
        role: formData.role,
        avatar: "/assets/avatar.png",
        enrolledCourses: [],
        completedLessons: []
      };
    }

    // Save session to Local Storage
    localStorage.setItem('lms_user', JSON.stringify(authenticatedUser));
    
    // Redirect to Dashboard
    navigate('/dashboard');
  };

  return (
    <div className="container py-5 fade-in d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
      <div className="bg-card p-5 rounded-4 shadow-sm hover-lift w-100" style={{ maxWidth: '500px' }}>
        
        <div className="text-center mb-4">
          <h2 className="fw-bold" style={{ color: 'var(--primary)' }}>
            {isLogin ? 'Welcome Back' : 'Join EduQuest'}
          </h2>
          <p className="text-muted-custom">
            {isLogin ? 'Sign in to continue your learning journey.' : 'Create an account to start learning.'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Registration Only: Name Field */}
          {!isLogin && (
            <div className="mb-3 fade-in">
              <label className="form-label fw-medium small">Full Name</label>
              <input 
                type="text" 
                name="name"
                className="form-control bg-card text-color py-2" 
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required={!isLogin}
              />
            </div>
          )}

          {/* Email Field (Both) */}
          <div className="mb-3">
            <label className="form-label fw-medium small">Email Address</label>
            <input 
              type="email" 
              name="email"
              className="form-control bg-card text-color py-2" 
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password Field (Both) */}
          <div className="mb-3">
            <label className="form-label fw-medium small">Password</label>
            <input 
              type="password" 
              name="password"
              className="form-control bg-card text-color py-2" 
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Registration Only: Role Selection */}
          {!isLogin && (
            <div className="mb-4 fade-in">
              <label className="form-label fw-medium small">I want to...</label>
              <select 
                name="role" 
                className="form-select bg-card text-color py-2"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="student">Learn (Student)</option>
                <option value="teacher">Teach (Instructor)</option>
              </select>
            </div>
          )}

          {/* Submit Button */}
          <button type="submit" className="btn btn-primary w-100 py-2 rounded-pill fw-medium mb-3 hover-lift">
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        {/* Toggle State */}
        <div className="text-center mt-3 border-top pt-3" style={{ borderColor: 'var(--border-color)' }}>
          <p className="text-muted-custom small mb-0">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span 
              className="fw-bold" 
              style={{ color: 'var(--secondary)', cursor: 'pointer' }}
              onClick={handleToggle}
            >
              {isLogin ? 'Sign Up' : 'Sign In'}
            </span>
          </p>
        </div>

      </div>
    </div>
  );
}