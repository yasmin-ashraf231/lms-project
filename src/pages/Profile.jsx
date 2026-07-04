import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const sessionUser = localStorage.getItem('lms_user');
    if (!sessionUser) {
      navigate('/auth');
    } else {
      const parsed = JSON.parse(sessionUser);
      setUser(parsed);
      setEditName(parsed.name);
    }
  }, [navigate]);

  const handleSave = () => {
    const updatedUser = { ...user, name: editName };
    localStorage.setItem('lms_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
    setIsEditing(false);
  };

  if (!user) return null;

  return (
    <div className="container py-5 fade-in">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          
          <div className="bg-card p-5 rounded-4 shadow-sm border text-center mb-4 hover-lift">
            
            {/* Real Avatar Image added here */}
            <img 
              src={user.avatar || "/assets/avatar.png"} 
              alt="Profile" 
              className="rounded-circle shadow-sm mb-4 border" 
              style={{ width: '120px', height: '120px', objectFit: 'cover', borderColor: 'var(--border-color)' }}
            />
            
            {isEditing ? (
              <div className="mb-4 w-50 mx-auto fade-in">
                <input 
                  type="text" 
                  className="form-control text-center mb-3 bg-card text-color" 
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
                <div className="d-flex justify-content-center gap-2">
                  <button className="btn btn-primary rounded-pill px-4" onClick={handleSave}>Save</button>
                  <button className="btn btn-outline-secondary rounded-pill px-4" onClick={() => { setIsEditing(false); setEditName(user.name); }}>Cancel</button>
                </div>
              </div>
            ) : (
              <div className="fade-in">
                <h2 className="fw-bold mb-1">{user.name}</h2>
                <p className="text-muted-custom mb-3">{user.email}</p>
                <span className="badge rounded-pill bg-secondary text-dark text-capitalize px-3 py-2 mb-4">
                  {user.role} Account
                </span>
                <br />
                <button className="btn btn-outline-primary rounded-pill px-4 hover-lift" onClick={() => setIsEditing(true)}>
                  Edit Profile
                </button>
              </div>
            )}
          </div>

          <div className="row g-4">
            <div className="col-md-6">
              <div className="bg-card p-4 rounded-4 shadow-sm border text-center hover-lift">
                <h1 className="fw-bold mb-0" style={{ color: 'var(--primary)' }}>
                  {user.enrolledCourses ? user.enrolledCourses.length : 0}
                </h1>
                <p className="text-muted-custom small mb-0 text-uppercase tracking-widest mt-2">Enrolled Courses</p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="bg-card p-4 rounded-4 shadow-sm border text-center hover-lift">
                <h1 className="fw-bold mb-0" style={{ color: 'var(--secondary)' }}>
                  {user.completedLessons ? user.completedLessons.length : 0}
                </h1>
                <p className="text-muted-custom small mb-0 text-uppercase tracking-widest mt-2">Completed Lessons</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}