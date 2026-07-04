import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="container py-5 fade-in">
      {/* Hero Section */}
      <div className="row align-items-center min-vh-50 py-5 my-5">
        <div className="col-lg-6 text-center text-lg-start mb-5 mb-lg-0">
          <span className="badge rounded-pill px-3 py-2 mb-3" style={{ backgroundColor: 'var(--accent)', color: '#fff' }}>
            🚀 Master Your Craft
          </span>
          <h1 className="display-3 fw-bold mb-4" style={{ lineHeight: '1.2' }}>
            Learn Without <br/>
            <span style={{ color: 'var(--primary)' }}>Limits</span>
          </h1>
          <p className="lead text-muted-custom mb-5 pe-lg-5">
            Build your portfolio, elevate your skills, and accelerate your career with world-class courses designed by industry experts.
          </p>
          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start">
            <Link to="/courses" className="btn btn-primary btn-lg rounded-pill px-5 hover-lift">
              Explore Courses
            </Link>
            <Link to="/auth" className="btn btn-outline-secondary btn-lg rounded-pill px-5 hover-lift" style={{ color: 'var(--text-color)', borderColor: 'var(--border-color)' }}>
              Start for Free
            </Link>
          </div>
        </div>
        
        <div className="col-lg-6 text-center fade-in">
          {/* Real Banner Image added here */}
          <img 
            src="/assets/banner.jpg" 
            alt="EduQuest Learning" 
            className="img-fluid rounded-4 shadow-lg hover-lift w-100" 
            style={{ objectFit: 'cover', maxHeight: '500px' }} 
          />
        </div>
      </div>
    </div>
  );
}