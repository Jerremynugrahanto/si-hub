import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Search, Filter, ChevronDown, ArrowRight } from 'lucide-react';

const courses = [
  { id: 1, name: 'Pemrograman Web', lecturer: 'Dr. Andi Wijaya', projects: 45, semester: '2024/1', year: '2024', icon: '💻', category: 'Programming' },
  { id: 2, name: 'Data Mining', lecturer: 'Prof. Sri Mulyani', projects: 38, semester: '2024/1', year: '2024', icon: '📊', category: 'Data' },
  { id: 3, name: 'UI/UX Design', lecturer: 'Ir. Bambang Hermanto', projects: 52, semester: '2024/1', year: '2024', icon: '🎨', category: 'Design' },
  { id: 4, name: 'Mobile Programming', lecturer: 'Dr. Dewi Lestari', projects: 41, semester: '2024/1', year: '2024', icon: '📱', category: 'Programming' },
  { id: 5, name: 'Database Systems', lecturer: 'Prof. Hadi Santoso', projects: 36, semester: '2024/1', year: '2024', icon: '🗄️', category: 'Programming' },
  { id: 6, name: 'Machine Learning', lecturer: 'Dr. Budi Raharjo', projects: 29, semester: '2023/2', year: '2023', icon: '🤖', category: 'Data' },
  { id: 7, name: 'Software Engineering', lecturer: 'Ir. Siti Rahmawati', projects: 44, semester: '2024/1', year: '2024', icon: '⚙️', category: 'Programming' },
  { id: 8, name: 'Information Security', lecturer: 'Dr. Ahmad Fauzi', projects: 31, semester: '2023/2', year: '2023', icon: '🔒', category: 'Security' },
  { id: 9, name: 'Cloud Computing', lecturer: 'Prof. Rina Anggraini', projects: 27, semester: '2024/1', year: '2024', icon: '☁️', category: 'Infrastructure' },
];

const yearOptions = ['Semua Tahun', '2024', '2023', '2022'];
const semesterOptions = ['Semua Semester', '2024/1', '2023/2', '2023/1'];

export function CoursesPage() {
  const [selectedYear, setSelectedYear] = useState('Semua Tahun');
  const [selectedSemester, setSelectedSemester] = useState('Semua Semester');
  const [searchQuery, setSearchQuery] = useState('');
  const [isYearOpen, setIsYearOpen] = useState(false);
  const [isSemesterOpen, setIsSemesterOpen] = useState(false);

  const filteredCourses = courses.filter((course) => {
    const matchesYear = selectedYear === 'Semua Tahun' || course.year === selectedYear;
    const matchesSemester = selectedSemester === 'Semua Semester' || course.semester === selectedSemester;
    const matchesSearch = course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.lecturer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesYear && matchesSemester && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#751f44] to-[#9a2857] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Mata Kuliah</h1>
            <p className="text-xl text-white/90 max-w-2xl">
              Jelajahi mata kuliah Program Studi Sistem Informasi dan lihat project-project
              mahasiswa yang telah diselesaikan
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-12"
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Cari mata kuliah atau dosen..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44] focus:border-transparent"
              />
            </div>

            {/* Year Filter */}
            <div className="relative">
              <button
                onClick={() => setIsYearOpen(!isYearOpen)}
                className="w-full md:w-48 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between hover:border-[#751f44] transition-colors duration-200"
              >
                <span className="text-gray-700">{selectedYear}</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isYearOpen ? 'rotate-180' : ''}`} />
              </button>
              {isYearOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-xl z-10">
                  {yearOptions.map((year) => (
                    <button
                      key={year}
                      onClick={() => {
                        setSelectedYear(year);
                        setIsYearOpen(false);
                      }}
                      className={`w-full px-4 py-3 text-left hover:bg-red-50 transition-colors duration-200 first:rounded-t-xl last:rounded-b-xl ${
                        selectedYear === year ? 'bg-red-50 text-[#751f44] font-medium' : 'text-gray-700'
                      }`}
                    >
                      {year}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Semester Filter */}
            <div className="relative">
              <button
                onClick={() => setIsSemesterOpen(!isSemesterOpen)}
                className="w-full md:w-48 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-between hover:border-[#751f44] transition-colors duration-200"
              >
                <span className="text-gray-700">{selectedSemester}</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isSemesterOpen ? 'rotate-180' : ''}`} />
              </button>
              {isSemesterOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-xl z-10">
                  {semesterOptions.map((semester) => (
                    <button
                      key={semester}
                      onClick={() => {
                        setSelectedSemester(semester);
                        setIsSemesterOpen(false);
                      }}
                      className={`w-full px-4 py-3 text-left hover:bg-red-50 transition-colors duration-200 first:rounded-t-xl last:rounded-b-xl ${
                        selectedSemester === semester ? 'bg-red-50 text-[#751f44] font-medium' : 'text-gray-700'
                      }`}
                    >
                      {semester}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 text-sm text-gray-600">
            Menampilkan {filteredCourses.length} dari {courses.length} mata kuliah
          </div>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Link
                to={`/courses/${course.id}`}
                className="group block bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 hover:border-[#751f44]/30"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-red-50 to-red-100 rounded-xl flex items-center justify-center text-3xl">
                    {course.icon}
                  </div>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                    {course.semester}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#751f44] transition-colors duration-300">
                  {course.name}
                </h3>

                <p className="text-sm text-gray-600 mb-4">{course.lecturer}</p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#751f44] rounded-full" />
                    <span className="text-sm text-gray-600">{course.projects} projects</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#751f44] group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredCourses.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Tidak ada mata kuliah ditemukan</h3>
            <p className="text-gray-600">Coba ubah filter atau kata kunci pencarian Anda</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
