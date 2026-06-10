import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Plus, ChevronRight, Calendar, User, FileText, X, Globe, Lock } from 'lucide-react';
import { toast } from 'sonner';

interface Project {
  id: string;
  title: string;
  description: string;
  tools: string[];
  image: string;
  grade?: string;
  submittedAt: string;
  isPublic: boolean;
}

interface Course {
  id: string;
  code: string;
  name: string;
  lecturer: string;
  semester: string;
  credits: string;
  color: string;
  projects: Project[];
}

export function StudentCourses() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [courses, setCourses] = useState<Course[]>([
    {
      id: '1',
      code: 'SI-301',
      name: 'Pemrograman Web',
      lecturer: 'Dr. Andi Wijaya',
      semester: 'Genap 2024/2025',
      credits: '3 SKS',
      color: 'from-blue-500 to-blue-600',
      projects: [
        {
          id: '1',
          title: 'Platform E-Commerce berbasasis web',
          description: 'E-commerce platform dengan fitur pembayaran online',
          tools: ['React', 'Node.js', 'MongoDB'],
          image: 'https://images.unsplash.com/photo-1699495592088-f63b5d1b1e83?w=600',
          grade: 'A',
          submittedAt: '2024-04-15',
          isPublic: false
        }
      ]
    },
    {
      id: '2',
      code: 'SI-302',
      name: 'Data Mining',
      lecturer: 'Prof. Sri Mulyani',
      semester: 'Genap 2024/2025',
      credits: '3 SKS',
      color: 'from-green-500 to-green-600',
      projects: []
    },
    {
      id: '3',
      code: 'SI-303',
      name: 'UI/UX Design',
      lecturer: 'Ir. Bambang Hermanto',
      semester: 'Genap 2024/2025',
      credits: '3 SKS',
      color: 'from-purple-500 to-purple-600',
      projects: []
    },
    {
      id: '4',
      code: 'SI-304',
      name: 'Mobile Programming',
      lecturer: 'Dr. Dewi Lestari',
      semester: 'Genap 2024/2025',
      credits: '3 SKS',
      color: 'from-orange-500 to-orange-600',
      projects: []
    },
    {
      id: '5',
      code: 'SI-201',
      name: 'Database Systems',
      lecturer: 'Prof. Hadi Santoso',
      semester: 'Genap 2024/2025',
      credits: '3 SKS',
      color: 'from-red-500 to-red-600',
      projects: []
    }
  ]);

  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    tools: '',
    image: '',
    isPublic: false
  });

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourse) return;

    const newProject: Project = {
      id: Date.now().toString(),
      title: projectForm.title,
      description: projectForm.description,
      tools: projectForm.tools.split(',').map(t => t.trim()),
      image: projectForm.image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600',
      submittedAt: new Date().toISOString().split('T')[0],
      isPublic: projectForm.isPublic
    };

    setCourses(courses.map(course =>
      course.id === selectedCourse.id
        ? { ...course, projects: [...course.projects, newProject] }
        : course
    ));

    setProjectForm({ title: '', description: '', tools: '', image: '', isPublic: false });
    setShowProjectForm(false);
    toast.success('Project berhasil ditambahkan!');
  };

  const handleDeleteProject = (courseId: string, projectId: string) => {
    setCourses(courses.map(course =>
      course.id === courseId
        ? { ...course, projects: course.projects.filter(p => p.id !== projectId) }
        : course
    ));
    toast.success('Project berhasil dihapus!');
  };

  const handleBack = () => {
    setSelectedCourse(null);
    setShowProjectForm(false);
    setProjectForm({ title: '', description: '', tools: '', image: '', isPublic: false });
  };

  const handleTogglePublic = (courseId: string, projectId: string) => {
    setCourses(courses.map(course =>
      course.id === courseId
        ? {
            ...course,
            projects: course.projects.map(p =>
              p.id === projectId ? { ...p, isPublic: !p.isPublic } : p
            )
          }
        : course
    ));
    const project = courses.find(c => c.id === courseId)?.projects.find(p => p.id === projectId);
    if (project) {
      toast.success(project.isPublic ? 'Project disembunyikan dari halaman publik' : 'Projek dipublikasikan ke halaman mata kuliah!');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        {selectedCourse ? (
          <div className="flex items-center gap-4">
            <button
              onClick={handleBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <ChevronRight className="w-6 h-6 text-gray-600 rotate-180" />
            </button>
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900">{selectedCourse.name}</h1>
              <p className="text-gray-600 mt-1">{selectedCourse.code} • {selectedCourse.lecturer}</p>
            </div>
          </div>
        ) : (
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Mata Kuliah</h1> 
            <p className="text-gray-600 mt-1">Mata kuliah yang Anda ikuti</p> 
          </div>
        )}

        {selectedCourse && (
          <button
            onClick={() => setShowProjectForm(!showProjectForm)}
            className="flex items-center gap-2 px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-colors duration-300"
          >
            {showProjectForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
            {showProjectForm ? 'Cancel' : 'Tambah Projek'} 
          </button>
        )}
      </div>

      {/* Course List View */}
      {!selectedCourse && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <motion.button
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              onClick={() => setSelectedCourse(course)}
              className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden text-left"
            >
              <div className={`h-3 bg-gradient-to-r ${course.color}`} />
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-14 h-14 bg-gradient-to-br ${course.color} rounded-xl flex items-center justify-center`}>
                    <BookOpen className="w-7 h-7 text-white" />
                  </div>
                  <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-[#751f44] group-hover:translate-x-1 transition-all duration-300" />
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 mb-1 group-hover:text-[#751f44] transition-colors duration-300">
                  {course.name}
                </h3>
                <p className="text-sm text-gray-600 mb-1">{course.code}</p>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                  <User className="w-4 h-4" />
                  <span>{course.lecturer}</span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-500">{course.semester}</span>
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-bold text-gray-900">{course.projects.length} Projects</span>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      )}

      {/* Course Detail View */}
      {selectedCourse && (
        <div className="space-y-6">
          {/* Course Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-gradient-to-r ${selectedCourse.color} rounded-2xl p-8 text-white`}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-white/80 text-sm mb-1">Kode Mata Kuliah</p>
                <p className="text-xl font-bold">{selectedCourse.code}</p>
              </div>
              <div>
                <p className="text-white/80 text-sm mb-1">SKS</p>
                <p className="text-xl font-bold">{selectedCourse.credits}</p>
              </div>
              <div>
                <p className="text-white/80 text-sm mb-1">Total Projek</p>
                <p className="text-xl font-bold">{selectedCourse.projects.length}</p>
              </div>
            </div>
          </motion.div>

          {/* Add Project Form */}
          <AnimatePresence>
            {showProjectForm && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-2xl shadow-lg p-8"
              >
                <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Tambah Projek Baru</h2>
                <form onSubmit={handleAddProject} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nama Projek *
                      </label>
                      <input
                        type="text"
                        value={projectForm.title}
                        onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                        placeholder="E-Commerce Platform"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Framework yang Digunakan *
                      </label>
                      <input
                        type="text"
                        value={projectForm.tools}
                        onChange={(e) => setProjectForm({ ...projectForm, tools: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                        placeholder="React, Node.js, MongoDB"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Deskripsi *
                    </label>
                    <textarea
                      value={projectForm.description}
                      onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                      placeholder="Describe your project..."
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Link Github 
                    </label>
                    <input
                      type="url"
                      value={projectForm.image}
                      onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                      placeholder="https://..."
                    />
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-200 rounded-xl">
                    <input
                      type="checkbox"
                      id="isPublic"
                      checked={projectForm.isPublic}
                      onChange={(e) => setProjectForm({ ...projectForm, isPublic: e.target.checked })}
                      className="w-5 h-5 text-[#751f44] border-gray-300 rounded focus:ring-[#751f44]"
                    />
                    <label htmlFor="isPublic" className="flex items-center gap-2 text-sm font-medium text-gray-700 cursor-pointer">
                      <Globe className="w-4 h-4 text-blue-600" />
                      <span>Tampilkan project ini di halaman publik mata kuliah</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-colors duration-300"
                  >
                    Simpan Projek
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Projects List */}
          {selectedCourse.projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {selectedCourse.projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      {project.isPublic ? (
                        <span className="flex items-center gap-1 px-3 py-1.5 bg-green-500 text-white rounded-full text-xs font-bold shadow-lg">
                          <Globe className="w-3 h-3" />
                          Public
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 px-3 py-1.5 bg-gray-700 text-white rounded-full text-xs font-bold shadow-lg">
                          <Lock className="w-3 h-3" />
                          Private
                        </span>
                      )}
                    </div>
                    {project.grade && (
                      <div className="absolute top-4 right-4">
                        <span className="px-4 py-2 bg-white rounded-full font-bold text-[#751f44] shadow-lg">
                          Grade: {project.grade}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-extrabold text-gray-900 mb-2">{project.title}</h3>
                    <p className="text-gray-700 text-sm mb-4 line-clamp-2">{project.description}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                      <Calendar className="w-4 h-4" />
                      <span>Submitted: {new Date(project.submittedAt).toLocaleDateString('id-ID')}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-3 py-1 bg-[#751f44]/10 text-[#751f44] rounded-lg text-xs font-bold"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => handleTogglePublic(selectedCourse.id, project.id)}
                        className={`px-4 py-2 rounded-lg transition-colors duration-300 font-medium flex items-center justify-center gap-2 ${
                          project.isPublic
                            ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            : 'bg-green-50 text-green-600 hover:bg-green-100'
                        }`}
                      >
                        {project.isPublic ? (
                          <>
                            <Lock className="w-4 h-4" />
                            <span>Private</span>
                          </>
                        ) : (
                          <>
                            <Globe className="w-4 h-4" />
                            <span>Publish</span>
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => handleDeleteProject(selectedCourse.id, project.id)}
                        className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors duration-300 font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : !showProjectForm && (
            <div className="bg-white rounded-2xl shadow-md p-12 text-center">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Tidak ada projek</h3>
              <p className="text-gray-600 mb-6">Mulai dengan mengupload projek pertama Anda di {selectedCourse.name}</p>
              <button
                onClick={() => setShowProjectForm(true)}
                className="px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-colors duration-300"
              >
                Upload projek pertama Anda
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
