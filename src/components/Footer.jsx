
export default function Footer() {
  return (
    <footer className="bg-card py-5 border-top mt-auto transition-all">
      <div className="container text-center text-md-start">
        <div className="row gy-4">
          <div className="col-md-4">
            <h5 className="fw-bold mb-3">
              <span style={{ color: 'var(--primary)' }}>Edu</span>
              <span style={{ color: 'var(--secondary)' }}>Quest</span>
            </h5>
            <p className="text-muted-custom small">
              Empowering learners worldwide with modern, accessible, and high-quality educational content.
            </p>
          </div>
          
          <div className="col-md-4">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled text-muted-custom small d-flex flex-column gap-2">
              <li className="hover-lift" style={{ cursor: 'pointer' }}>About Us</li>
              <li className="hover-lift" style={{ cursor: 'pointer' }}>Contact Support</li>
              <li className="hover-lift" style={{ cursor: 'pointer' }}>Become an Instructor</li>
            </ul>
          </div>

          <div className="col-md-4">
            <h6 className="fw-bold mb-3">Legal</h6>
            <ul className="list-unstyled text-muted-custom small d-flex flex-column gap-2">
              <li className="hover-lift" style={{ cursor: 'pointer' }}>Privacy Policy</li>
              <li className="hover-lift" style={{ cursor: 'pointer' }}>Terms of Service</li>
            </ul>
          </div>
        </div>
        
        <div className="text-center mt-5 pt-3 border-top border-secondary opacity-25"></div>
        <p className="text-center text-muted-custom small mb-0">
          &copy; {new Date().getFullYear()} EduQuest LMS. All rights reserved.
        </p>
      </div>
    </footer>
  );
}