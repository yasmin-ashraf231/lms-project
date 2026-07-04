import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { mockCourses } from '../data';

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [course, setCourse] = useState(null);
  const [user, setUser] = useState(null);
  const [isEnrolled, setIsEnrolled] = useState(false);

  useEffect(() => {
    const foundCourse = mockCourses.find(c => c.id === parseInt(id));
    setCourse(foundCourse);

    const sessionUser = localStorage.getItem('lms_user');
    if (sessionUser) {
      const parsedUser = JSON.parse(sessionUser);
      setUser(parsedUser);
      
      if (parsedUser.enrolledCourses && parsedUser.enrolledCourses.includes(parseInt(id))) {
        setIsEnrolled(true);
      }
    }
  }, [id]);

  const handleEnroll = () => {
    if (!user) {
      navigate('/auth');
      return;
    }

    const updatedUser = {
      ...user,
      enrolledCourses: [...(user.enrolledCourses || []), course.id]
    };
    
    localStorage.setItem('lms_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
    setIsEnrolled(true);
  };

  if (!course) {
    return (
      <div className="container py-5 text-center fade-in">
        <h2 className="text-muted-custom mt-5">Course Not Found</h2>
        <Link to="/courses" className="btn btn-primary mt-3 rounded-pill">Browse Courses</Link>
      </div>
    );
  }

  return (
    <div className="container py-5 fade-in">
      
      <div className="mb-5 border-bottom pb-4" style={{ borderColor: 'var(--border-color)' }}>
        <span className="badge rounded-pill mb-3 px-3 py-2" style={{ backgroundColor: 'var(--secondary)', color: '#000' }}>
          {course.category}
        </span>
        <h1 className="display-4 fw-bold mb-3">{course.title}</h1>
        <p className="lead text-muted-custom">{course.description}</p>
      </div>

      <div className="row g-5">
        <div className="col-lg-8">
          
          <h4 className="fw-bold mb-3">About this course</h4>
          <p className="text-muted-custom mb-5" style={{ lineHeight: '1.8' }}>
            Dive deep into the concepts and tools you need to succeed. 
            This comprehensive course designed by {course.instructor} will take you step-by-step 
            through practical, real-world examples. Whether you are aiming to upgrade your 
            current skills or start a completely new career path, this curriculum is tailored for your success.
          </p>

          <h4 className="fw-bold mb-4">Course Syllabus</h4>
          <div className="list-group list-group-flush mb-5 bg-card rounded-4 border overflow-hidden">
            {course.lessons.map((lesson, index) => (
              <div 
                key={lesson.id} 
                className="list-group-item bg-card text-color d-flex justify-content-between align-items-center py-3 border-bottom transition-all hover-lift"
              >
                <div className="d-flex align-items-center gap-3">
                  <div className="rounded-circle bg-primary bg-opacity-10 d-flex justify-content-center align-items-center fw-bold" style={{ width: '35px', height: '35px', color: 'var(--primary)' }}>
                    {index + 1}
                  </div>
                  <span className="fw-medium">{lesson.title}</span>
                </div>
                <span className="text-muted-custom small bg-secondary bg-opacity-10 px-2 py-1 rounded">
                  {lesson.duration}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="col-lg-4">
          <div className="bg-card rounded-4 shadow-sm border p-4 sticky-top hover-lift" style={{ top: '100px' }}>
            
            {/* Real Image Tag added here */}
            <img 
              src={course.image} 
              alt={course.title} 
              className="w-100 rounded-3 mb-4" 
              style={{ height: '200px', objectFit: 'cover' }} 
            />
            
            <div className="d-flex flex-column gap-3 mb-4 text-muted-custom">
              <div className="d-flex justify-content-between border-bottom pb-2" style={{ borderColor: 'var(--border-color)' }}>
                <span>👨‍🏫 Instructor</span>
                <span className="fw-medium" style={{ color: 'var(--text-color)' }}>{course.instructor}</span>
              </div>
              <div className="d-flex justify-content-between border-bottom pb-2" style={{ borderColor: 'var(--border-color)' }}>
                <span>⏱️ Duration</span>
                <span className="fw-medium" style={{ color: 'var(--text-color)' }}>{course.duration}</span>
              </div>
              <div className="d-flex justify-content-between border-bottom pb-2" style={{ borderColor: 'var(--border-color)' }}>
                <span>📊 Level</span>
                <span className="fw-medium" style={{ color: 'var(--text-color)' }}>{course.level}</span>
              </div>
              <div className="d-flex justify-content-between pb-2">
                <span>👥 Students</span>
                <span className="fw-medium" style={{ color: 'var(--text-color)' }}>{course.students.toLocaleString()}</span>
              </div>
            </div>

            {isEnrolled ? (
              <Link to={`/learn/${course.id}`} className="btn btn-outline-primary w-100 py-3 rounded-pill fw-bold hover-lift">
                Continue Learning
              </Link>
            ) : (
              <button onClick={handleEnroll} className="btn btn-primary w-100 py-3 rounded-pill fw-bold hover-lift shadow-sm">
                Enroll Now — Free
              </button>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}