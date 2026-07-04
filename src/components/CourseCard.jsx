import { Link } from 'react-router-dom';

export default function CourseCard({ course, isEnrolled = false }) {
  const progress = isEnrolled ? Math.floor(Math.random() * 60) + 20 : 0; 

  return (
    <div className="card h-100 bg-card border-0 shadow-sm hover-lift fade-in overflow-hidden rounded-4">
      {/* Real Image Tag added here */}
      <img 
        src={course.image} 
        alt={course.title} 
        style={{ height: '180px', objectFit: 'cover', width: '100%', borderBottom: '1px solid var(--border-color)' }} 
      />

      <div className="card-body d-flex flex-column p-4">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <span className="badge rounded-pill fw-normal" style={{ backgroundColor: 'var(--primary)', color: '#fff' }}>
            {course.category}
          </span>
          <span className="text-muted-custom small flex-shrink-0 ms-2">
            ⭐ {course.rating}
          </span>
        </div>
        
        <h5 className="card-title fw-bold mt-2 mb-1 text-truncate-2">
          {course.title}
        </h5>
        <p className="card-text text-muted-custom small mb-3">
          by {course.instructor}
        </p>

        <div className="mt-auto">
          {isEnrolled ? (
            <>
              <div className="d-flex justify-content-between small text-muted-custom mb-1">
                <span>Progress</span>
                <span>{progress}%</span>
              </div>
              <div className="progress mb-3" style={{ height: '6px' }}>
                <div 
                  className="progress-bar rounded-pill" 
                  role="progressbar" 
                  style={{ width: `${progress}%`, backgroundColor: 'var(--secondary)' }}
                ></div>
              </div>
              <Link to={`/learn/${course.id}`} className="btn btn-outline-primary w-100 rounded-pill btn-sm hover-lift">
                Continue Learning
              </Link>
            </>
          ) : (
            <div className="d-flex justify-content-between align-items-center border-top pt-3 mt-2" style={{ borderColor: 'var(--border-color)' }}>
              <span className="fw-bold" style={{ color: 'var(--primary)' }}>{course.duration}</span>
              <Link to={`/course/${course.id}`} className="btn btn-primary btn-sm rounded-pill px-3 hover-lift">
                View Details
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}