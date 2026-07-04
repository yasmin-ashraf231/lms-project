import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { mockCourses } from '../data';

export default function LearningArena() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [user, setUser] = useState(null);
  
  // Arena State
  const [activeTab, setActiveTab] = useState('lesson'); // 'lesson', 'progress', 'quiz', 'certificate'
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  
  // Quiz State
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Generic Quiz Data
  const quizData = [
    { question: "What is the primary goal of this course?", options: ["To memorize syntax", "To build practical, real-world skills", "To watch videos passively", "To pass a test"], answer: 1 },
    { question: "How do you ensure you retain what you learn?", options: ["Practice coding alongside the lessons", "Only read the documentation", "Skip the exercises", "Sleep immediately after"], answer: 0 },
    { question: "Which of the following is a core concept taught here?", options: ["Advanced procrastination", "UI/UX principles and Clean Code", "Database hacking", "Hardware maintenance"], answer: 1 }
  ];

  useEffect(() => {
    const sessionUser = localStorage.getItem('lms_user');
    if (!sessionUser) {
      navigate('/auth');
      return;
    }
    
    const parsedUser = JSON.parse(sessionUser);
    setUser(parsedUser);

    const foundCourse = mockCourses.find(c => c.id === parseInt(id));
    if (!foundCourse) {
      navigate('/courses');
    } else {
      setCourse(foundCourse);
      
      // Auto-select the first uncompleted lesson
      const firstUncompletedIndex = foundCourse.lessons.findIndex(l => !parsedUser.completedLessons?.includes(l.id));
      if (firstUncompletedIndex !== -1) {
        setCurrentLessonIndex(firstUncompletedIndex);
      }
    }
  }, [id, navigate]);

  if (!course || !user) return <div className="container py-5 text-center">Loading...</div>;

  // Progress Calculations
  const completedLessons = user.completedLessons || [];
  const courseCompletedCount = course.lessons.filter(l => completedLessons.includes(l.id)).length;
  const progressPercent = Math.round((courseCompletedCount / course.lessons.length) * 100);
  const isCourseComplete = progressPercent === 100;

  // Actions
  const markLessonCompleted = () => {
    const currentLessonId = course.lessons[currentLessonIndex].id;
    if (!completedLessons.includes(currentLessonId)) {
      const updatedUser = {
        ...user,
        completedLessons: [...completedLessons, currentLessonId]
      };
      localStorage.setItem('lms_user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
    
    // Auto-advance
    if (currentLessonIndex < course.lessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1);
    } else if (progressPercent >= 100 || courseCompletedCount + 1 === course.lessons.length) {
      setActiveTab('certificate');
    }
  };

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
  };

  const resetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  // --- RENDER HELPERS ---

  const renderLessonView = () => (
    <div className="fade-in">
      {/* Video Placeholder */}
      <div className="bg-dark rounded-4 mb-4 d-flex align-items-center justify-content-center position-relative overflow-hidden shadow-md" style={{ height: '450px', border: '1px solid var(--border-color)' }}>
        <div className="text-center text-white">
          <div className="rounded-circle bg-primary d-flex align-items-center justify-content-center mx-auto mb-3 hover-lift" style={{ width: '80px', height: '80px', cursor: 'pointer' }}>
            <span className="fs-1 ms-2">▶</span>
          </div>
          <p className="text-white-50 mb-0">Video Player Placeholder</p>
          <h4 className="fw-bold">{course.lessons[currentLessonIndex].title}</h4>
        </div>
      </div>

      {/* Lesson Controls */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center bg-card p-4 rounded-4 shadow-sm border">
        <button 
          className="btn btn-outline-secondary rounded-pill px-4 mb-3 mb-md-0"
          disabled={currentLessonIndex === 0}
          onClick={() => setCurrentLessonIndex(currentLessonIndex - 1)}
        >
          ← Previous
        </button>
        
        <button 
          className="btn btn-primary rounded-pill px-5 fw-bold hover-lift mb-3 mb-md-0"
          onClick={markLessonCompleted}
        >
          {completedLessons.includes(course.lessons[currentLessonIndex].id) ? '✅ Completed' : 'Mark as Completed'}
        </button>

        <button 
          className="btn btn-outline-secondary rounded-pill px-4"
          disabled={currentLessonIndex === course.lessons.length - 1}
          onClick={() => setCurrentLessonIndex(currentLessonIndex + 1)}
        >
          Next →
        </button>
      </div>
    </div>
  );

  const renderProgressView = () => (
    <div className="bg-card p-5 rounded-4 shadow-sm border fade-in text-center">
      <h2 className="fw-bold mb-4" style={{ color: 'var(--primary)' }}>Your Progress</h2>
      
      <div className="position-relative mx-auto mb-4" style={{ width: '150px', height: '150px' }}>
        <svg className="w-100 h-100" viewBox="0 0 36 36">
          <path className="text-secondary opacity-25" strokeDasharray="100, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
          <path className="text-primary" strokeDasharray={`${progressPercent}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" style={{ transition: 'stroke-dasharray 1s ease' }} />
        </svg>
        <div className="position-absolute top-50 start-50 translate-middle">
          <h2 className="fw-bold mb-0">{progressPercent}%</h2>
        </div>
      </div>

      <div className="row justify-content-center g-4 mt-2">
        <div className="col-md-5">
          <div className="p-3 border rounded-3 bg-secondary bg-opacity-10">
            <h3 className="fw-bold text-success mb-1">{courseCompletedCount}</h3>
            <p className="text-muted-custom small mb-0">Completed Lessons</p>
          </div>
        </div>
        <div className="col-md-5">
          <div className="p-3 border rounded-3 bg-primary bg-opacity-10">
            <h3 className="fw-bold text-primary mb-1">{course.lessons.length - courseCompletedCount}</h3>
            <p className="text-muted-custom small mb-0">Remaining Lessons</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderQuizView = () => {
    let score = 0;
    if (quizSubmitted) {
      quizData.forEach((q, index) => {
        if (quizAnswers[index] === q.answer) score++;
      });
    }

    return (
      <div className="bg-card p-4 p-md-5 rounded-4 shadow-sm border fade-in">
        <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-4">
          <h3 className="fw-bold mb-0">Course Knowledge Check</h3>
          {quizSubmitted && (
            <span className={`badge fs-6 ${score === quizData.length ? 'bg-success' : 'bg-warning text-dark'}`}>
              Score: {score} / {quizData.length}
            </span>
          )}
        </div>

        {quizData.map((q, qIndex) => (
          <div key={qIndex} className="mb-5">
            <h5 className="fw-medium mb-3">{qIndex + 1}. {q.question}</h5>
            <div className="d-flex flex-column gap-2">
              {q.options.map((opt, oIndex) => {
                let btnClass = "btn btn-outline-secondary text-start p-3 rounded-3";
                if (quizAnswers[qIndex] === oIndex) btnClass = "btn btn-primary text-start p-3 rounded-3";
                
                // Show correct/incorrect styles if submitted
                if (quizSubmitted) {
                  if (oIndex === q.answer) btnClass = "btn btn-success text-start p-3 rounded-3 text-white";
                  else if (quizAnswers[qIndex] === oIndex && oIndex !== q.answer) btnClass = "btn btn-danger text-start p-3 rounded-3 text-white";
                  else btnClass = "btn btn-outline-secondary text-start p-3 rounded-3 opacity-50";
                }

                return (
                  <button 
                    key={oIndex} 
                    className={btnClass}
                    disabled={quizSubmitted}
                    onClick={() => setQuizAnswers({...quizAnswers, [qIndex]: oIndex})}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {quizSubmitted ? (
          <button className="btn btn-outline-primary rounded-pill px-5 py-2 hover-lift" onClick={resetQuiz}>
            Retry Quiz
          </button>
        ) : (
          <button 
            className="btn btn-primary rounded-pill px-5 py-2 hover-lift fw-bold"
            disabled={Object.keys(quizAnswers).length !== quizData.length}
            onClick={handleQuizSubmit}
          >
            Submit Answers
          </button>
        )}
      </div>
    );
  };

  const renderCertificateView = () => (
    <div className="fade-in">
      {!isCourseComplete ? (
        <div className="bg-card p-5 rounded-4 shadow-sm border text-center">
          <h1 className="display-1 opacity-25 mb-3">🔒</h1>
          <h3 className="fw-bold mb-2">Certificate Locked</h3>
          <p className="text-muted-custom">Complete all lessons ({progressPercent}% done) to unlock your certificate of completion.</p>
          <button className="btn btn-primary rounded-pill mt-3 px-4" onClick={() => setActiveTab('lesson')}>
            Continue Learning
          </button>
        </div>
      ) : (
        <div className="bg-card p-5 rounded-4 shadow-sm border text-center position-relative overflow-hidden" style={{ minHeight: '500px' }}>
          {/* Decorative Elements */}
          <div className="position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-10" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 15%, 0 35%)' }}></div>
          <div className="position-absolute bottom-0 start-0 w-100 h-100 bg-secondary opacity-10" style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 85%, 0 65%)' }}></div>
          
          <div className="position-relative z-index-1 mt-4">
            <h5 className="text-uppercase tracking-widest text-muted-custom mb-4 border-bottom pb-3 d-inline-block">Certificate of Completion</h5>
            <h1 className="display-4 fw-bold mb-4" style={{ color: 'var(--primary)', fontFamily: 'serif' }}>{user.name}</h1>
            <p className="lead text-muted-custom mb-4">has successfully completed the course</p>
            <h2 className="fw-bold mb-5">{course.title}</h2>
            
            <div className="d-flex justify-content-center gap-5 mt-5 pt-4">
              <div className="text-center">
                <div className="border-bottom border-dark border-2 mb-2" style={{ width: '150px' }}></div>
                <p className="text-muted-custom small text-uppercase mb-0">{course.instructor}</p>
                <p className="text-muted-custom small" style={{ fontSize: '10px' }}>Lead Instructor</p>
              </div>
              <div className="text-center">
                <div className="border-bottom border-dark border-2 mb-2" style={{ width: '150px' }}></div>
                <p className="text-muted-custom small text-uppercase mb-0">EduQuest LMS</p>
                <p className="text-muted-custom small" style={{ fontSize: '10px' }}>{new Date().toLocaleDateString()}</p>
              </div>
            </div>
            <button className="btn btn-outline-primary rounded-pill px-4 mt-5 hover-lift shadow-sm bg-card">
              Download PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="container-fluid py-4 px-lg-5 fade-in">
      
      {/* Top Header */}
      <div className="mb-4 d-flex align-items-center">
        <Link to="/dashboard" className="btn btn-sm btn-outline-secondary rounded-pill me-3">← Dashboard</Link>
        <h4 className="fw-bold mb-0 text-truncate">{course.title}</h4>
      </div>

      <div className="row g-4">
        {/* Left Column: Main Content Area */}
        <div className="col-lg-8 col-xl-9 order-2 order-lg-1">
          {activeTab === 'lesson' && renderLessonView()}
          {activeTab === 'progress' && renderProgressView()}
          {activeTab === 'quiz' && renderQuizView()}
          {activeTab === 'certificate' && renderCertificateView()}
        </div>

        {/* Right Column: Sidebar Navigation */}
        <div className="col-lg-4 col-xl-3 order-1 order-lg-2">
          <div className="bg-card rounded-4 shadow-sm border p-3 sticky-top" style={{ top: '90px' }}>
            
            {/* Tab Navigation */}
            <div className="d-flex flex-lg-column gap-2 mb-4 overflow-auto pb-2 pb-lg-0">
              <button className={`btn rounded-3 text-start px-3 py-2 fw-medium ${activeTab === 'lesson' ? 'btn-primary' : 'btn-light bg-transparent border'}`} onClick={() => setActiveTab('lesson')}>
                📚 Lessons
              </button>
              <button className={`btn rounded-3 text-start px-3 py-2 fw-medium ${activeTab === 'quiz' ? 'btn-primary' : 'btn-light bg-transparent border'}`} onClick={() => setActiveTab('quiz')}>
                📝 Final Quiz
              </button>
              <button className={`btn rounded-3 text-start px-3 py-2 fw-medium ${activeTab === 'progress' ? 'btn-primary' : 'btn-light bg-transparent border'}`} onClick={() => setActiveTab('progress')}>
                📊 Progress
              </button>
              <button className={`btn rounded-3 text-start px-3 py-2 fw-medium ${activeTab === 'certificate' ? 'btn-primary' : 'btn-light bg-transparent border'}`} onClick={() => setActiveTab('certificate')}>
                🎓 Certificate
              </button>
            </div>

            <hr className="my-3 text-muted" />

            {/* Syllabus List (Only highly relevant when in Lesson view, but good for context) */}
            <h6 className="fw-bold mb-3 px-2">Course Syllabus</h6>
            <div className="list-group list-group-flush rounded-3 overflow-hidden border">
              {course.lessons.map((lesson, index) => {
                const isCompleted = completedLessons.includes(lesson.id);
                const isActive = currentLessonIndex === index && activeTab === 'lesson';
                
                return (
                  <button 
                    key={lesson.id}
                    className={`list-group-item list-group-item-action py-3 text-start border-bottom ${isActive ? 'bg-primary bg-opacity-10 text-primary fw-bold' : 'bg-card text-color'}`}
                    onClick={() => {
                      setCurrentLessonIndex(index);
                      setActiveTab('lesson');
                    }}
                  >
                    <div className="d-flex align-items-start gap-2">
                      <span className="mt-1">{isCompleted ? '✅' : '⏳'}</span>
                      <div>
                        <div className="small">{index + 1}. {lesson.title}</div>
                        <div className="text-muted-custom" style={{ fontSize: '0.75rem' }}>{lesson.duration}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}