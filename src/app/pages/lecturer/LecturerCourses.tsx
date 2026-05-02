import { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Users, ArrowLeft, Star, Calendar, FileText, ExternalLink, Github } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  student: string;
  nim: string;
  description: string;
  tools: string[];
  image: string;
  submittedAt: string;
  grade: number | null;
  demoUrl?: string;
  githubUrl?: string;
}

interface Course {
  id: string;
  code: string;
  name: string;
  semester: string;
  credits: string;
  students: number;
  color: string;
  projects: Project[];
}

export function LecturerCourses() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [gradingProject, setGradingProject] = useState<Project | null>(null);
  const [gradeValue, setGradeValue] = useState('');

  const courses: Course[] = [
    {
      id: '1',
      code: 'SI-301',
      name: 'Pemrograman Web',
      semester: 'Semester 5',
      credits: '3 SKS',
      students: 42,
      color: 'from-blue-500 to-blue-600',
      projects: [
        {
          id: 'p1',
          title: 'E-Commerce Website with React',
          student: 'Ahmad Rizki',
          nim: '2021001',
          description: 'Full-stack e-commerce platform with user authentication, product catalog, shopping cart, and payment integration.',
          tools: ['React', 'Node.js', 'MongoDB', 'Express'],
          image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800',
          submittedAt: '2 May 2026',
          grade: null,
          demoUrl: 'https://ecommerce-demo.com',
          githubUrl: 'https://github.com/ahmadrizki/ecommerce'
        },
        {
          id: 'p2',
          title: 'Task Management Dashboard',
          student: 'Siti Nurhaliza',
          nim: '2021015',
          description: 'Interactive task management application with drag-and-drop functionality and team collaboration features.',
          tools: ['React', 'TypeScript', 'Tailwind CSS'],
          image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800',
          submittedAt: '1 May 2026',
          grade: 90,
        },
        {
          id: 'p3',
          title: 'Social Media Dashboard',
          student: 'Budi Santoso',
          nim: '2021023',
          description: 'Analytics dashboard for social media metrics with data visualization and real-time updates.',
          tools: ['React', 'Chart.js', 'Firebase'],
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
          submittedAt: '30 April 2026',
          grade: 85,
        },
      ],
    },
    {
      id: '2',
      code: 'SI-205',
      name: 'Basis Data',
      semester: 'Semester 4',
      credits: '3 SKS',
      students: 38,
      color: 'from-green-500 to-green-600',
      projects: [
        {
          id: 'p4',
          title: 'Hospital Management System Database',
          student: 'Budi Santoso',
          nim: '2021023',
          description: 'Comprehensive database system for managing hospital operations including patient records, appointments, and billing.',
          tools: ['MySQL', 'PHP', 'Bootstrap'],
          image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800',
          submittedAt: '1 May 2026',
          grade: null,
        },
      ],
    },
    {
      id: '3',
      code: 'SI-102',
      name: 'Sistem Informasi',
      semester: 'Semester 2',
      credits: '3 SKS',
      students: 45,
      color: 'from-purple-500 to-purple-600',
      projects: [
        {
          id: 'p5',
          title: 'Inventory Management System',
          student: 'Dewi Lestari',
          nim: '2021008',
          description: 'Web-based inventory system for tracking stock levels, orders, and suppliers.',
          tools: ['HTML', 'CSS', 'JavaScript', 'PHP'],
          image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800',
          submittedAt: '29 April 2026',
          grade: 88,
        },
      ],
    },
    {
      id: '4',
      code: 'SI-401',
      name: 'Pengembangan Aplikasi Mobile',
      semester: 'Semester 7',
      credits: '3 SKS',
      students: 31,
      color: 'from-orange-500 to-orange-600',
      projects: [],
    },
  ];

  const handleGradeSubmit = (projectId: string) => {
    if (!gradeValue || !selectedCourse) return;

    const grade = parseInt(gradeValue);
    if (grade < 0 || grade > 100) {
      alert('Grade must be between 0 and 100');
      return;
    }

    const updatedProjects = selectedCourse.projects.map(p =>
      p.id === projectId ? { ...p, grade } : p
    );
    setSelectedCourse({ ...selectedCourse, projects: updatedProjects });
    setGradingProject(null);
    setGradeValue('');
  };

  if (selectedCourse) {
    return (
      <div className="space-y-6">
        {/* Back Button */}
        <button
          onClick={() => setSelectedCourse(null)}
          className="flex items-center gap-2 text-gray-600 hover:text-[#751f44] transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Courses</span>
        </button>

        {/* Course Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`bg-gradient-to-br ${selectedCourse.color} rounded-2xl shadow-lg p-8 text-white`}
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm font-medium text-white/80 mb-2">{selectedCourse.code}</div>
              <h1 className="text-3xl font-extrabold mb-2">{selectedCourse.name}</h1>
              <div className="flex items-center gap-4 text-sm text-white/90">
                <span>{selectedCourse.semester}</span>
                <span>•</span>
                <span>{selectedCourse.credits}</span>
                <span>•</span>
                <span>{selectedCourse.students} Students</span>
              </div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
              <div className="text-2xl font-extrabold">{selectedCourse.students}</div>
              <div className="text-xs text-white/80">Enrolled</div>
            </div>
          </div>
        </motion.div>

        {/* Student Projects */}
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-6">
            Student Projects ({selectedCourse.projects.length})
          </h2>

          {selectedCourse.projects.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-md p-12 text-center">
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No projects submitted yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {selectedCourse.projects.map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="grid md:grid-cols-3 gap-6 p-6">
                    {/* Project Image */}
                    <div className="md:col-span-1">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-48 object-cover rounded-xl"
                      />
                    </div>

                    {/* Project Details */}
                    <div className="md:col-span-2 space-y-4">
                      <div>
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-xl font-extrabold text-gray-900">{project.title}</h3>
                            <p className="text-sm text-gray-600 mt-1">
                              {project.student} • {project.nim}
                            </p>
                          </div>
                          {project.grade !== null ? (
                            <div className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-xl">
                              <Star className="w-5 h-5 fill-current" />
                              <span className="font-bold">{project.grade}</span>
                            </div>
                          ) : (
                            <span className="bg-orange-100 text-orange-700 px-4 py-2 rounded-xl text-sm font-medium">
                              Not Graded
                            </span>
                          )}
                        </div>
                        <p className="text-gray-700 text-sm">{project.description}</p>
                      </div>

                      {/* Tools */}
                      <div className="flex flex-wrap gap-2">
                        {project.tools.map((tool, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>

                      {/* Submitted Date */}
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="w-4 h-4" />
                        <span>Submitted: {project.submittedAt}</span>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-3 pt-2">
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors duration-200"
                          >
                            <ExternalLink className="w-4 h-4" />
                            <span className="text-sm font-medium">View Demo</span>
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-xl hover:bg-gray-900 transition-colors duration-200"
                          >
                            <Github className="w-4 h-4" />
                            <span className="text-sm font-medium">GitHub</span>
                          </a>
                        )}
                        {project.grade === null ? (
                          gradingProject?.id === project.id ? (
                            <div className="flex items-center gap-2">
                              <input
                                type="number"
                                min="0"
                                max="100"
                                value={gradeValue}
                                onChange={(e) => setGradeValue(e.target.value)}
                                placeholder="0-100"
                                className="w-24 px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                              />
                              <button
                                onClick={() => handleGradeSubmit(project.id)}
                                className="px-4 py-2 bg-[#751f44] text-white rounded-xl hover:bg-[#5a1734] transition-colors duration-200"
                              >
                                Submit
                              </button>
                              <button
                                onClick={() => {
                                  setGradingProject(null);
                                  setGradeValue('');
                                }}
                                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors duration-200"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setGradingProject(project)}
                              className="px-4 py-2 bg-[#751f44] text-white rounded-xl hover:bg-[#5a1734] transition-colors duration-200"
                            >
                              Grade Project
                            </button>
                          )
                        ) : (
                          <button
                            onClick={() => {
                              setGradingProject(project);
                              setGradeValue(project.grade?.toString() || '');
                            }}
                            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors duration-200"
                          >
                            Update Grade
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">My Courses</h1>
        <p className="text-gray-600">Manage your courses and review student submissions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setSelectedCourse(course)}
            className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className={`h-2 bg-gradient-to-r ${course.color}`}></div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-sm font-medium text-gray-500">{course.code}</span>
                  <h3 className="text-xl font-extrabold text-gray-900 mt-1">{course.name}</h3>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center`}>
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{course.semester}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>{course.students} Students Enrolled</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FileText className="w-4 h-4" />
                  <span>{course.projects.length} Project{course.projects.length !== 1 ? 's' : ''} Submitted</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">{course.credits}</span>
                  <span className="text-sm font-medium text-[#751f44]">View Details →</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
