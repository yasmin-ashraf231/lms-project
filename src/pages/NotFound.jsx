import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container py-5 d-flex align-items-center justify-content-center fade-in" style={{ minHeight: '70vh' }}>
      <div className="text-center">
        <h1 className="fw-bold mb-0" style={{ fontSize: '8rem', color: 'var(--primary)', lineHeight: '1' }}>
          404
        </h1>
        <div className="badge rounded-pill bg-secondary text-dark px-3 py-2 mb-4 fs-6">
          Page Not Found
        </div>
        <h3 className="fw-bold mb-3">Oops! You've wandered off the syllabus.</h3>
        <p className="text-muted-custom mb-5 mx-auto" style={{ maxWidth: '500px' }}>
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable. Let's get you back to learning.
        </p>
        <Link to="/" className="btn btn-primary btn-lg rounded-pill px-5 hover-lift shadow-sm">
          Return to Home
        </Link>
      </div>
    </div>
  );
}