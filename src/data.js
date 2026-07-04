// Fake backend data for our LMS

export const categories = ["All", "Web Development", "Design", "Data Science", "Marketing"];

export const mockCourses = [
  {
    id: 1,
    title: "Modern React & Next.js Masterclass",
    description: "Learn to build scalable, full-stack applications from scratch using modern React patterns.",
    image: "/assets/course1.jpg",
    category: "Web Development",
    level: "Intermediate",
    instructor: "Sarah Jenkins",
    duration: "12 Hours",
    rating: 4.8,
    students: 1240,
    lessons: [
      { id: 101, title: "Introduction to React 18", duration: "10:00", isCompleted: true },
      { id: 102, title: "Hooks Deep Dive", duration: "25:30", isCompleted: false },
      { id: 103, title: "State Management", duration: "18:45", isCompleted: false }
    ]
  },
  {
    id: 2,
    title: "UI/UX Design Fundamentals",
    description: "Master the art of creating beautiful, user-centric interfaces using Figma.",
    image: "/assets/course2.jpg",
    category: "Design",
    level: "Beginner",
    instructor: "David Chen",
    duration: "8 Hours",
    rating: 4.9,
    students: 3420,
    lessons: [
      { id: 201, title: "Color Theory Basics", duration: "12:00", isCompleted: false },
      { id: 202, title: "Typography Rules", duration: "15:20", isCompleted: false }
    ]
  },
  {
    id: 3,
    title: "Python for Data Science",
    description: "Analyze complex datasets and build machine learning models with Python.",
    image: "/assets/course3.jpg",
    category: "Data Science",
    level: "Advanced",
    instructor: "Dr. Elena Rossi",
    duration: "20 Hours",
    rating: 4.7,
    students: 890,
    lessons: [
      { id: 301, title: "Pandas Crash Course", duration: "30:00", isCompleted: false }
    ]
  }
];

export const mockUser = {
  name: "Alex Developer",
  email: "alex@example.com",
  role: "student", // can be 'student' or 'teacher'
  avatar: "/assets/avatar.png",
  enrolledCourses: [1], // IDs of courses
  completedLessons: [101]
};