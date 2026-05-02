import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X, Edit, Trash2, BookOpen, Users, User, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

interface Student {
  id: string;
  name: string;
  nim: string;
}

interface Course {
  id: string;
  code: string;
  name: string;
  lecturer: string;
  lecturerId: string;
  semester: string;
  credits: string;
  students: Student[];
}

const availableLecturers = [
  { id: '1', name: 'Dr. Andi Wijaya', nip: '198501012010121001' },
  { id: '2', name: 'Prof. Sri Mulyani', nip: '197801011998022001' },
  { id: '3', name: 'Ir. Bambang Hermanto', nip: '198203151999031002' },
  { id: '4', name: 'Dr. Dewi Lestari', nip: '198905072012122001' },
  { id: '5', name: 'Prof. Hadi Santoso', nip: '197512102000121001' },
];

const availableStudents = [
  { id: '1', name: 'Ahmad Rizki', nim: '2021001' },
  { id: '2', name: 'Siti Nurhaliza', nim: '2021015' },
  { id: '3', name: 'Budi Santoso', nim: '2021023' },
  { id: '4', name: 'Dewi Lestari', nim: '2021008' },
  { id: '5', name: 'Rina Kusuma', nim: '2021012' },
  { id: '6', name: 'Eko Prasetyo', nim: '2021019' },
  { id: '7', name: 'Maya Anggraini', nim: '2021025' },
  { id: '8', name: 'Farhan Ahmad', nim: '2021031' },
];

export function AdminCourseManagement() {
  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showStudentSelector, setShowStudentSelector] = useState(false);

  const [courses, setCourses] = useState<Course[]>([
    {
      id: '1',
      code: 'SI-301',
      name: 'Pemrograman Web',
      lecturer: 'Dr. Andi Wijaya',
      lecturerId: '1',
      semester: 'Genap 2024/2025',
      credits: '3 SKS',
      students: [
        { id: '1', name: 'Ahmad Rizki', nim: '2021001' },
        { id: '2', name: 'Siti Nurhaliza', nim: '2021015' },
        { id: '3', name: 'Budi Santoso', nim: '2021023' },
      ]
    },
    {
      id: '2',
      code: 'SI-302',
      name: 'Data Mining',
      lecturer: 'Prof. Sri Mulyani',
      lecturerId: '2',
      semester: 'Genap 2024/2025',
      credits: '3 SKS',
      students: [
        { id: '5', name: 'Rina Kusuma', nim: '2021012' },
        { id: '6', name: 'Eko Prasetyo', nim: '2021019' },
      ]
    },
  ]);

  const [formData, setFormData] = useState({
    code: '',
    name: '',
    lecturerId: '',
    semester: '',
    credits: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const lecturer = availableLecturers.find(l => l.id === formData.lecturerId);
    if (!lecturer) return;

    if (editingCourse) {
      setCourses(courses.map(c => c.id === editingCourse.id
        ? { ...c, ...formData, lecturer: lecturer.name }
        : c
      ));
      toast.success('Course updated successfully!');
    } else {
      const newCourse: Course = {
        id: Date.now().toString(),
        code: formData.code,
        name: formData.name,
        lecturer: lecturer.name,
        lecturerId: formData.lecturerId,
        semester: formData.semester,
        credits: formData.credits,
        students: []
      };
      setCourses([...courses, newCourse]);
      toast.success('Course created successfully!');
    }

    resetForm();
  };

  const handleEdit = (course: Course) => {
    setEditingCourse(course);
    setFormData({
      code: course.code,
      name: course.name,
      lecturerId: course.lecturerId,
      semester: course.semester,
      credits: course.credits
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this course?')) {
      setCourses(courses.filter(c => c.id !== id));
      toast.success('Course deleted successfully!');
    }
  };

  const handleAddStudent = (student: Student) => {
    if (!selectedCourse) return;

    const isAlreadyEnrolled = selectedCourse.students.some(s => s.id === student.id);
    if (isAlreadyEnrolled) {
      toast.error('Student already enrolled in this course!');
      return;
    }

    setCourses(courses.map(c =>
      c.id === selectedCourse.id
        ? { ...c, students: [...c.students, student] }
        : c
    ));
    setSelectedCourse({ ...selectedCourse, students: [...selectedCourse.students, student] });
    toast.success('Student added successfully!');
  };

  const handleRemoveStudent = (studentId: string) => {
    if (!selectedCourse) return;

    setCourses(courses.map(c =>
      c.id === selectedCourse.id
        ? { ...c, students: c.students.filter(s => s.id !== studentId) }
        : c
    ));
    setSelectedCourse({
      ...selectedCourse,
      students: selectedCourse.students.filter(s => s.id !== studentId)
    });
    toast.success('Student removed successfully!');
  };

  const resetForm = () => {
    setFormData({
      code: '',
      name: '',
      lecturerId: '',
      semester: '',
      credits: ''
    });
    setEditingCourse(null);
    setShowForm(false);
  };

  if (selectedCourse) {
    const unenrolledStudents = availableStudents.filter(
      s => !selectedCourse.students.some(enrolled => enrolled.id === s.id)
    );

    return (
      <div className="space-y-6">
        {/* Back Button */}
        <button
          onClick={() => {
            setSelectedCourse(null);
            setShowStudentSelector(false);
          }}
          className="flex items-center gap-2 text-gray-600 hover:text-[#751f44] transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Courses</span>
        </button>

        {/* Course Header */}
        <div className="bg-gradient-to-br from-[#751f44] to-[#9a2857] rounded-2xl p-8 text-white">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm font-medium text-white/80 mb-2">{selectedCourse.code}</div>
              <h1 className="text-3xl font-extrabold mb-2">{selectedCourse.name}</h1>
              <div className="flex items-center gap-4 text-sm text-white/90">
                <span>{selectedCourse.lecturer}</span>
                <span>•</span>
                <span>{selectedCourse.semester}</span>
                <span>•</span>
                <span>{selectedCourse.credits}</span>
              </div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
              <div className="text-2xl font-extrabold">{selectedCourse.students.length}</div>
              <div className="text-xs text-white/80">Students</div>
            </div>
          </div>
        </div>

        {/* Add Student Button */}
        <button
          onClick={() => setShowStudentSelector(!showStudentSelector)}
          className="flex items-center gap-2 px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-colors duration-300"
        >
          {showStudentSelector ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showStudentSelector ? 'Cancel' : 'Add Student'}
        </button>

        {/* Student Selector */}
        <AnimatePresence>
          {showStudentSelector && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-xl font-extrabold text-gray-900 mb-4">Available Students</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {unenrolledStudents.map(student => (
                  <div
                    key={student.id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-[#751f44] transition-colors duration-200"
                  >
                    <div>
                      <p className="font-bold text-gray-900">{student.name}</p>
                      <p className="text-sm text-gray-600">{student.nim}</p>
                    </div>
                    <button
                      onClick={() => handleAddStudent(student)}
                      className="px-4 py-2 bg-[#751f44] text-white rounded-lg hover:bg-[#5a1734] transition-colors duration-200"
                    >
                      Add
                    </button>
                  </div>
                ))}
              </div>
              {unenrolledStudents.length === 0 && (
                <p className="text-center text-gray-500 py-8">All students are enrolled</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Enrolled Students */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h3 className="text-xl font-extrabold text-gray-900 mb-4">Enrolled Students ({selectedCourse.students.length})</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedCourse.students.map(student => (
              <div
                key={student.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#751f44] rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{student.name}</p>
                    <p className="text-sm text-gray-600">{student.nim}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleRemoveStudent(student.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          {selectedCourse.students.length === 0 && (
            <p className="text-center text-gray-500 py-8">No students enrolled yet</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Course Management</h1>
          <p className="text-gray-600 mt-1">Manage courses and assign lecturers & students</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-colors duration-300"
        >
          {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showForm ? 'Cancel' : 'Add Course'}
        </button>
      </div>

      {/* Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-extrabold text-gray-900 mb-6">
              {editingCourse ? 'Edit Course' : 'Add New Course'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Course Code *
                  </label>
                  <input
                    type="text"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                    placeholder="SI-301"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Course Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                    placeholder="Pemrograman Web"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Lecturer *
                  </label>
                  <select
                    value={formData.lecturerId}
                    onChange={(e) => setFormData({ ...formData, lecturerId: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                    required
                  >
                    <option value="">Select Lecturer</option>
                    {availableLecturers.map(lecturer => (
                      <option key={lecturer.id} value={lecturer.id}>
                        {lecturer.name} - {lecturer.nip}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Semester *
                  </label>
                  <input
                    type="text"
                    value={formData.semester}
                    onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                    placeholder="Genap 2024/2025"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Credits *
                  </label>
                  <select
                    value={formData.credits}
                    onChange={(e) => setFormData({ ...formData, credits: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                    required
                  >
                    <option value="">Select Credits</option>
                    <option value="2 SKS">2 SKS</option>
                    <option value="3 SKS">3 SKS</option>
                    <option value="4 SKS">4 SKS</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-colors duration-300"
              >
                {editingCourse ? 'Update Course' : 'Create Course'}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Courses List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course, index) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-12 h-12 bg-gradient-to-br from-[#751f44] to-[#9a2857] rounded-xl flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-500 mb-1">{course.code}</div>
                  <h3 className="text-xl font-extrabold text-gray-900 mb-2">{course.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{course.lecturer}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span>{course.semester}</span>
                    <span>•</span>
                    <span>{course.credits}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                    <Users className="w-4 h-4" />
                    <span>{course.students.length} Students</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-2 pt-4 border-t border-gray-200">
              <button
                onClick={() => setSelectedCourse(course)}
                className="flex-1 px-4 py-2 bg-[#751f44] text-white rounded-lg hover:bg-[#5a1734] transition-colors duration-200"
              >
                Manage Students
              </button>
              <button
                onClick={() => handleEdit(course)}
                className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
              >
                <Edit className="w-5 h-5" />
              </button>
              <button
                onClick={() => handleDelete(course.id)}
                className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {courses.length === 0 && (
        <div className="bg-white rounded-2xl shadow-md p-12 text-center">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">No courses found</h3>
          <p className="text-gray-600">Add your first course to get started</p>
        </div>
      )}
    </div>
  );
}
