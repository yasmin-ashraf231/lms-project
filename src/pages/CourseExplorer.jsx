import { useState } from 'react';
import { mockCourses, categories } from '../data';
import CourseCard from '../components/CourseCard';

export default function CourseExplorer() {
  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');

  // Filter Logic
  const filteredCourses = mockCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;

    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <div className="container py-5 fade-in">
      
      {/* Page Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold display-5" style={{ color: 'var(--primary)' }}>Explore Courses</h1>
        <p className="text-muted-custom lead">Discover your next passion. Learn from industry experts.</p>
      </div>

      {/* Filters Section */}
      <div className="bg-card p-4 rounded-4 shadow-sm mb-5 border-0">
        <div className="row g-3">
          {/* Search Bar */}
          <div className="col-md-5">
            <label className="form-label fw-medium small text-muted-custom">Search Courses</label>
            <input 
              type="text" 
              className="form-control bg-card text-color border py-2" 
              placeholder="Search by title or instructor..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Category Filter */}
          <div className="col-md-4">
            <label className="form-label fw-medium small text-muted-custom">Category</label>
            <select 
              className="form-select bg-card text-color border py-2"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map((cat, index) => (
                <option key={index} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Level Filter */}
          <div className="col-md-3">
            <label className="form-label fw-medium small text-muted-custom">Difficulty</label>
            <select 
              className="form-select bg-card text-color border py-2"
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="mb-3 d-flex justify-content-between align-items-center">
        <h5 className="fw-bold mb-0">Showing {filteredCourses.length} results</h5>
      </div>

      {/* Course Grid */}
      {filteredCourses.length > 0 ? (
        <div className="row g-4">
          {filteredCourses.map(course => (
            <div className="col-md-6 col-lg-4" key={course.id}>
              <CourseCard course={course} isEnrolled={false} />
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-5 bg-card rounded-4 shadow-sm mt-4">
          <h3 className="fw-bold text-muted-custom mb-3">No courses found 😔</h3>
          <p className="text-muted-custom mb-4">Try adjusting your search or filters to find what you're looking for.</p>
          <button 
            className="btn btn-outline-primary rounded-pill px-4 hover-lift"
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
              setSelectedLevel('All');
            }}
          >
            Clear All Filters
          </button>
        </div>
      )}

    </div>
  );
}