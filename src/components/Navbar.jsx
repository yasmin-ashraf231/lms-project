import { Link } from 'react-router-dom';

export default function Navbar({ theme, toggleTheme }) {
  return (
    <nav className="navbar navbar-expand-lg bg-card sticky-top shadow-sm py-3 transition-all">
      <div className="container">
        {/* Brand Logo */}
<Link className="navbar-brand fw-bold fs-4 d-flex align-items-center gap-2 hover-lift" to="/">
  {/* SVG Logo */}
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="32" 
    height="32" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="var(--primary)" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
  
  <div>
    <span style={{ color: 'var(--primary)' }}>Edu</span>
    <span style={{ color: 'var(--secondary)' }}>Quest</span>
  </div>
</Link>
        {/* Mobile Hamburger Menu */}
        <button 
          className="navbar-toggler border-0 shadow-none" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-medium">
            <li className="nav-item">
              <Link className="nav-link px-3" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link px-3" to="/courses">Courses</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link px-3" to="/dashboard">Dashboard</Link>
            </li>
          </ul>

          {/* Right Side Actions */}
          <div className="d-flex align-items-center gap-3">
            <button 
              onClick={toggleTheme} 
              className="btn btn-sm rounded-pill fw-medium px-3 bg-card hover-lift"
              style={{ border: '1px solid var(--border-color)', color: 'var(--text-color)' }}
            >
              {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
            </button>
            <Link to="/auth" className="btn btn-primary rounded-pill px-4 hover-lift">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}