import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockCourses } from '../data';
import CourseCard from '../components/CourseCard';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const sessionUser = localStorage.getItem('lms_user');
    if (!sessionUser) {
      navigate('/auth');
    } else {
      setUser(JSON.parse(sessionUser));
    }
  }, [navigate]);

  if (!user) return null;

  const handleLogout = () => {
    localStorage.removeItem('lms_user');
    navigate('/');
  };

  const renderStudentDashboard = () => {
    const myCourses = mockCourses.filter(course => 
      user.enrolledCourses?.includes(course.id) || [1, 2].includes(course.id)
    );

    return (
      <div className="fade-in">
        <h4 className="fw-bold mb-4 border-bottom pb-2" style={{ borderColor: 'var(--border-color)' }}>
          My Learning Path
        </h4>
        <div className="row g-4">
          {myCourses.map(course => (
            <div className="col-md-6 col-lg-4" key={course.id}>
              <CourseCard course={course} isEnrolled={true} />
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderTeacherDashboard = () => {
    return (
      <div className="fade-in">
        <h4 className="fw-bold mb-4 border-bottom pb-2" style={{ borderColor: 'var(--border-color)' }}>
          Instructor Overview
        </h4>
        
        <div className="row g-4 mb-5">
          <div className="col-md-4">
            <div className="bg-card p-4 rounded-4 shadow-sm border-start border-4" style={{ borderLeftColor: 'var(--primary) !important' }}>
              <p className="text-muted-custom small mb-1">Total Revenue</p>
              <h3 className="fw-bold mb-0">$12,450</h3>
            </div>
          </div>
          <div className="col-md-4">
            <div className="bg-card p-4 rounded-4 shadow-sm border-start border-4" style={{ borderLeftColor: 'var(--secondary) !important' }}>
              <p className="text-muted-custom small mb-1">Active Students</p>
              <h3 className="fw-bold mb-0">4,660</h3>
            </div>
          </div>
          <div className="col-md-4">
            <div className="bg-card p-4 rounded-4 shadow-sm border-start border-4" style={{ borderLeftColor: 'var(--accent) !important' }}>
              <p className="text-muted-custom small mb-1">Avg. Course Rating</p>
              <h3 className="fw-bold mb-0">4.8 / 5.0</h3>
            </div>
          </div>
        </div>

        <h5 className="fw-bold mb-3">Student Enrollments (This Month)</h5>
        <div className="bg-card rounded-4 p-5 d-flex align-items-end justify-content-around shadow-sm" style={{ height: '250px' }}>
          <div className="bg-primary rounded-top" style={{ width: '40px', height: '40%', opacity: 0.8 }}></div>
          <div className="bg-primary rounded-top" style={{ width: '40px', height: '60%', opacity: 0.9 }}></div>
          <div className="bg-secondary rounded-top" style={{ width: '40px', height: '90%' }}></div>
          <div className="bg-primary rounded-top" style={{ width: '40px', height: '50%', opacity: 0.8 }}></div>
          <div className="bg-primary rounded-top" style={{ width: '40px', height: '70%', opacity: 0.9 }}></div>
        </div>
      </div>
    );
  };

  return (
    <div className="container py-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 fade-in bg-card p-4 rounded-4 shadow-sm border-top border-4" style={{ borderTopColor: 'var(--primary) !important' }}>
        <div className="d-flex align-items-center gap-3 mb-3 mb-md-0">
          {/* Real Avatar Image added here */}
          <img 
            src={user.avatar || "/assets/avatar.png"} 
            alt="User Avatar" 
            className="rounded-circle border" 
            style={{ width: '60px', height: '60px', objectFit: 'cover', borderColor: 'var(--border-color)' }}
          />
          <div>
            <h2 className="fw-bold mb-0">Welcome back, {user.name.split(' ')[0]}!</h2>
            <p className="text-muted-custom mb-0 text-capitalize">Role: {user.role}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="btn btn-outline-danger rounded-pill px-4 hover-lift">
          Sign Out
        </button>
      </div>

      {user.role === 'teacher' ? renderTeacherDashboard() : renderStudentDashboard()}
      
    </div>
  );
}