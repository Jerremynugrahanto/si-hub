import { useState } from 'react';
import { Link } from 'react-router';

import { motion } from 'motion/react';
import { ChevronRight, Award, Users, BookOpen, Trophy, Calendar, ArrowRight, ExternalLink } from 'lucide-react';

const featuredProjects = [
  {
    id: 1,
    title: 'Juara 1 Desain Poster',
    student: 'Kelly Kirsten Audrey',
    year: '2020',
    category: 'Kompetsi',
    type: 'Desain Poster',
    image: "/image/portfolio2020.jpg",
    color: 'from-purple-500 to-pink-500',
  },
  {
   id: 5,
    title: 'Peraih Medali Emas, Bidang Matematika',
    student: 'Greycia Febrina Michelle',
    year: '2023',
    category: 'Kompetisi',
    type: 'Matematika',
    image: '/image/portfolio2023(2).jpeg',
    color: 'from-blue-500 to-cyan-500',
  },
  {
   id: 7,
    title: 'Google Student Ambassador (GSA)',
    student: 'Fauzan Ardian',
    year: '2025',
    category: 'Akademik',
    type: 'Google Student Ambassador',
    image: '/image/portfolio2025.jpg',
    color: 'from-orange-500 to-red-500',
  },
];

const courses = [
  { id: 1, name: 'Pemrograman Web', lecturer: 'Hendra Mayatopani, S.T.,M.M.SI.', projects: 45, icon: '💻' },
  { id: 2, name: 'Data Mining', lecturer: 'Rido Dwi Kurniawan S.E., M.Kom', projects: 38, icon: '📊' },
  { id: 3, name: 'UI/UX Design', lecturer: 'Afifah Trista Ayunda, S.Kom., M.Kom.', projects: 52, icon: '🎨' },
  { id: 4, name: 'Mobile Programming', lecturer: 'Wahyu Tisno Atmojo., S.Kom., M.Kom.', projects: 41, icon: '📱' },
  { id: 5, name: 'Database Systems', lecturer: 'Afifah Trista Ayunda, S.Kom., M.Kom.', projects: 36, icon: '🗄️' },
];

const achievements = [
  {
   id: 1,
    title: 'Juara 1 Desain Poster',
    student: 'Kelly Kirsten Audrey',
    year: '2020',
    category: 'Kompetsi',
    type: 'Desain Poster',
    image: "/image/portfolio2020.jpg",
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 5,
    title: 'Peraih Medali Emas, Bidang Matematika',
    student: 'Greycia Febrina Michelle',
    year: '2023',
    category: 'Kompetisi',
    type: 'Matematika',
    image: '/image/portfolio2023(2).jpeg',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 7,
    title: 'Google Student Ambassador (GSA)',
    student: 'Fauzan Ardian',
    year: '2025',
    category: 'Akademik',
    type: 'Google Student Ambassador',
    image: '/image/portfolio2025.jpg',
    color: 'from-orange-500 to-red-500',
  }
];

const infoTabs = [
  { id: 'competitions', label: 'Kompetisi' },
  { id: 'internships', label: 'Magang' },
  { id: 'seminars', label: 'Seminar' },
];

const infoData = {
  competitions: [
    { title: 'Hackathon Nasional 2026', deadline: '30 Apr 2026', category: 'Programming' },
    { title: 'UI/UX Design Challenge', deadline: '15 Mei 2026', category: 'Design' },
    { title: 'Data Science Competition', deadline: '20 Mei 2026', category: 'Data' },
  ],
  internships: [
    { title: 'Software Engineer Intern - Tech Co', deadline: '25 Apr 2026', category: 'Development' },
    { title: 'Data Analyst Intern - Startup', deadline: '10 Mei 2026', category: 'Data' },
    { title: 'UI/UX Designer Intern - Agency', deadline: '5 Mei 2026', category: 'Design' },
  ],
  seminars: [
    { title: 'AI & Machine Learning Workshop', deadline: '18 Apr 2026', category: 'Technology' },
    { title: 'Cloud Computing Seminar', deadline: '22 Apr 2026', category: 'Technology' },
    { title: 'Cybersecurity Basics', deadline: '28 Apr 2026', category: 'Security' },
  ],
};

export function HomePage() {
  const [activeTab, setActiveTab] = useState('competitions');

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#751f44] via-[#D32F2F] to-[#9a2857] pt-20">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="assets/fotokelas.jpg"
            alt="Students"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#751f44]/90 via-[#D32F2F]/85 to-[#9a2857]/90" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >

              <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
                Sistem Informasi
                <span className="block text-white/90">Showcase Karya &</span>
                <span className="block text-yellow-300">Prestasi Mahasiswa</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-10 leading-relaxed max-w-3xl">
                Menampilkan karya inovatif, prestasi gemilang, dan portfolio unggulan mahasiswa
                Program Studi Sistem Informasi dalam bidang teknologi, desain, dan data science.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/portfolio"
                  className="group px-8 py-4 bg-white text-[#751f44] rounded-xl font-bold hover:bg-yellow-300 hover:text-[#751f44] transition-all duration-300 hover:shadow-2xl hover:scale-105 flex items-center gap-2"
                >
                  Lihat Karya
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                <Link
                  to="/courses"
                  className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-bold hover:bg-white hover:text-[#751f44] transition-all duration-300 hover:shadow-2xl hover:scale-105"
                >
                  Explore Mata Kuliah
                </Link>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
            >
              {[
                { icon: Users, value: '500+', label: 'Mahasiswa' },
                { icon: BookOpen, value: '50+', label: 'Mata Kuliah' },
                { icon: Award, value: '200+', label: 'Projects' },
                { icon: Trophy, value: '35+', label: 'Penghargaan' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
                >
                  <stat.icon className="w-8 h-8 text-yellow-300 mb-3" />
                  <div className="text-3xl font-extrabold text-white mb-1">{stat.value}</div>
                  <div className="text-white/80 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2"
          >
            <div className="w-1.5 h-2 bg-white/50 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Student Projects */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Karya Unggulan Mahasiswa
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Eksplorasi project terbaik dari mahasiswa kami yang telah berprestasi
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  to={`/portfolio/${project.id}`}
                  className="group block bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                    <div className="absolute top-4 right-4">
                      <span className="px-4 py-1.5 bg-white/95 backdrop-blur-sm rounded-full text-xs font-bold text-gray-900">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#751f44] transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">oleh {project.student}</p>
                    <div className="flex items-center text-[#751f44] font-medium text-sm group-hover:gap-2 transition-all duration-300">
                      Lihat Detail
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              Lihat Semua Portfolio
              <ChevronRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-between items-end mb-12"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                Mata Kuliah Populer
              </h2>
              <p className="text-xl text-gray-600">
                Jelajahi mata kuliah dengan project-project menarik
              </p>
            </div>
            <Link
              to="/courses"
              className="hidden md:flex items-center gap-2 text-[#751f44] font-bold hover:gap-3 transition-all duration-300"
            >
              Lihat Semua
              <ChevronRight className="w-5 h-5" />
            </Link>
          </motion.div>

          <div className="overflow-x-auto pb-4 -mx-4 px-4">
            <div className="flex gap-6 min-w-max">
              {courses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link
                    to={`/courses/${course.id}`}
                    className="group block w-80 bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-6 hover:shadow-xl hover:border-[#751f44]/30 transition-all duration-500 hover:-translate-y-1"
                  >
                    <div className="text-4xl mb-4">{course.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#751f44] transition-colors duration-300">
                      {course.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">{course.lecturer}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <span className="text-sm text-gray-500">{course.projects} projects</span>
                      <ArrowRight className="w-5 h-5 text-[#751f44] group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="md:hidden text-center mt-8">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 text-[#751f44] font-bold"
            >
              Lihat Semua
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                Tentang Program Studi Sistem Informasi
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Program Studi Sistem Informasi merupakan program unggulan yang mempersiapkan
                mahasiswa menjadi profesional di bidang teknologi informasi, dengan fokus pada
                pengembangan sistem, analisis data, dan desain pengalaman pengguna.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Kami berkomitmen menghasilkan lulusan yang tidak hanya kompeten secara teknis,
                tetapi juga memiliki kreativitas, inovasi, dan kemampuan problem-solving yang
                tinggi untuk menghadapi tantangan industri 4.0.
              </p>
              <Link
                to="/program-profile"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-all duration-300 hover:shadow-xl hover:scale-105"
              >
                Pelajari Lebih Lanjut
                <ChevronRight className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/image/university.jpg"
                  alt="Campus"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#751f44] rounded-3xl -z-10" />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-yellow-300 rounded-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      {/* Achievements */}
<section className="py-24 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
        Prestasi & Penghargaan
      </h2>

      <p className="text-xl text-gray-600 max-w-2xl mx-auto">
        Dokumentasi sertifikat dan pencapaian terbaik mahasiswa Program Studi Sistem Informasi
      </p>
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {achievements.map((achievement, index) => (
        <motion.div
          key={achievement.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">

            <div className="relative h-64 overflow-hidden">
              <img
                src={achievement.image}
                alt={achievement.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              <div className="absolute top-4 right-4">
                <span className="px-4 py-1.5 bg-white/95 backdrop-blur-sm rounded-full text-xs font-bold text-gray-900">
                  {achievement.category}
                </span>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#751f44] transition-colors">
                {achievement.title}
              </h3>

              <p className="text-gray-600 text-sm mb-2">
                oleh {achievement.student}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  {achievement.year}
                </span>

                <span className="text-[#751f44] font-medium text-sm">
                  {achievement.type}
                </span>
              </div>
            </div>

          </div>
        </motion.div>
      ))}
    </div>

  </div>
</section>
      {/* Information Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Info SI Terkini
            </h2>
            <p className="text-xl text-gray-600">
              Update kompetisi, magang, dan seminar terbaru
            </p>
          </motion.div>

          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="flex flex-wrap gap-4 mb-8 border-b border-gray-200">
              {infoTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 font-bold rounded-t-xl transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'text-[#751f44] border-b-2 border-[#751f44]'
                      : 'text-gray-600 hover:text-[#751f44]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {infoData[activeTab as keyof typeof infoData].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-gray-50 rounded-xl p-6 border border-gray-200 hover:border-[#751f44] hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="px-3 py-1 bg-[#751f44]/10 text-[#751f44] rounded-full text-xs font-bold">
                      {item.category}
                    </span>
                    <Calendar className="w-5 h-5 text-gray-400" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">Deadline: {item.deadline}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
