import { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, BookOpen, Award, Info, FileText, Eye, Edit, Trash2, Plus, Save } from 'lucide-react';
import { toast } from 'sonner';

type Section = 'featured-works' | 'featured-courses' | 'about' | 'achievements' | 'latest-info';

interface FeaturedWork {
  id: string;
  title: string;
  student: string;
  image: string;
  order: number;
}

interface FeaturedCourse {
  id: string;
  code: string;
  name: string;
  order: number;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  year: string;
  order: number;
}

interface LatestInfo {
  id: string;
  title: string;
  category: string;
  order: number;
}

export function SuperAdminHomepageManagement() {
  const [activeSection, setActiveSection] = useState<Section>('featured-works');

  // Featured Works
  const [featuredWorks, setFeaturedWorks] = useState<FeaturedWork[]>([
    {
      id: '1',
      title: 'E-Commerce Platform',
      student: 'Ahmad Rizki',
      image: 'https://images.unsplash.com/photo-1699495592088-f63b5d1b1e83?w=600',
      order: 1
    },
    {
      id: '2',
      title: 'Learning Management System',
      student: 'Siti Nurhaliza',
      image: 'https://images.unsplash.com/photo-1625108867886-e41ad7562605?w=600',
      order: 2
    },
    {
      id: '3',
      title: 'Mobile Health Tracker',
      student: 'Dewi Lestari',
      image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600',
      order: 3
    },
  ]);

  // Featured Courses
  const [featuredCourses, setFeaturedCourses] = useState<FeaturedCourse[]>([
    { id: '1', code: 'SI-301', name: 'Pemrograman Web', order: 1 },
    { id: '2', code: 'SI-302', name: 'Data Mining', order: 2 },
    { id: '3', code: 'SI-303', name: 'UI/UX Design', order: 3 },
    { id: '4', code: 'SI-304', name: 'Mobile Programming', order: 4 },
  ]);

  // About Section
  const [aboutContent, setAboutContent] = useState({
    title: 'Program Studi Sistem Informasi',
    description: 'Program Studi Sistem Informasi merupakan program studi yang berfokus pada pengembangan dan pengelolaan sistem informasi untuk mendukung proses bisnis dan pengambilan keputusan organisasi.',
    vision: 'Menjadi program studi unggulan dalam bidang sistem informasi yang menghasilkan lulusan berkualitas dan berdaya saing global.',
    mission: [
      'Menyelenggarakan pendidikan berkualitas di bidang sistem informasi',
      'Melakukan penelitian yang inovatif dan aplikatif',
      'Mengembangkan kemitraan dengan industri dan masyarakat',
    ]
  });

  // Achievements
  const [achievements, setAchievements] = useState<Achievement[]>([
    {
      id: '1',
      title: 'Juara 1 Hackathon Nasional 2025',
      description: 'Tim mahasiswa SI meraih juara 1 pada kompetisi hackathon tingkat nasional',
      year: '2025',
      order: 1
    },
    {
      id: '2',
      title: 'Akreditasi A BAN-PT',
      description: 'Program Studi Sistem Informasi mendapat akreditasi A dari BAN-PT',
      year: '2024',
      order: 2
    },
    {
      id: '3',
      title: 'Best Paper Award IEEE Conference',
      description: 'Paper penelitian dosen SI meraih Best Paper Award',
      year: '2024',
      order: 3
    },
  ]);

  // Latest Info
  const [latestInfo, setLatestInfo] = useState<LatestInfo[]>([
    { id: '1', title: 'Kompetisi Hackathon Nasional 2026', category: 'competition', order: 1 },
    { id: '2', title: 'Seminar Nasional AI & Machine Learning', category: 'seminar', order: 2 },
    { id: '3', title: 'Lowongan Software Engineer - Tokopedia', category: 'job', order: 3 },
  ]);

  const sections = [
    { id: 'featured-works' as Section, label: 'Featured Works', icon: Briefcase, count: featuredWorks.length },
    { id: 'featured-courses' as Section, label: 'Featured Courses', icon: BookOpen, count: featuredCourses.length },
    { id: 'about' as Section, label: 'About Program', icon: FileText, count: 1 },
    { id: 'achievements' as Section, label: 'Achievements', icon: Award, count: achievements.length },
    { id: 'latest-info' as Section, label: 'Latest Info', icon: Info, count: latestInfo.length },
  ];

  const handleRemoveFeaturedWork = (id: string) => {
    setFeaturedWorks(featuredWorks.filter(w => w.id !== id));
    toast.success('Featured work removed!');
  };

  const handleRemoveFeaturedCourse = (id: string) => {
    setFeaturedCourses(featuredCourses.filter(c => c.id !== id));
    toast.success('Featured course removed!');
  };

  const handleRemoveAchievement = (id: string) => {
    setAchievements(achievements.filter(a => a.id !== id));
    toast.success('Achievement removed!');
  };

  const handleRemoveLatestInfo = (id: string) => {
    setLatestInfo(latestInfo.filter(i => i.id !== id));
    toast.success('Info removed!');
  };

  const handleSaveAbout = () => {
    toast.success('About section updated successfully!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900">Homepage Management</h1>
        <p className="text-gray-600 mt-1">Manage content displayed on the homepage</p>
      </div>

      {/* Section Selector */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <motion.button
              key={section.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveSection(section.id)}
              className={`p-4 rounded-2xl shadow-md transition-all duration-300 ${
                activeSection === section.id
                  ? 'bg-[#751f44] text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:shadow-lg'
              }`}
            >
              <Icon className="w-8 h-8 mx-auto mb-2" />
              <p className="font-bold text-sm">{section.label}</p>
              <p className="text-xs mt-1 opacity-80">{section.count} items</p>
            </motion.button>
          );
        })}
      </div>

      {/* Content Sections */}
      {activeSection === 'featured-works' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-md p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-extrabold text-gray-900">Featured Works</h2>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#751f44] text-white rounded-xl hover:bg-[#5a1734] transition-colors duration-300">
              <Plus className="w-4 h-4" />
              Add Work
            </button>
          </div>
          <p className="text-gray-600 mb-6">Select student projects to feature on the homepage</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredWorks.map((work) => (
              <div key={work.id} className="border border-gray-200 rounded-xl overflow-hidden hover:border-[#751f44] transition-colors duration-200">
                <img src={work.image} alt={work.title} className="w-full h-40 object-cover" />
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-gray-500">Order: {work.order}</span>
                    <div className="flex gap-1">
                      <button className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleRemoveFeaturedWork(work.id)}
                        className="p-1 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-900">{work.title}</h3>
                  <p className="text-sm text-gray-600">by {work.student}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {activeSection === 'featured-courses' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-md p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-extrabold text-gray-900">Featured Courses</h2>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#751f44] text-white rounded-xl hover:bg-[#5a1734] transition-colors duration-300">
              <Plus className="w-4 h-4" />
              Add Course
            </button>
          </div>
          <p className="text-gray-600 mb-6">Select courses to highlight on the homepage</p>
          <div className="space-y-3">
            {featuredCourses.map((course) => (
              <div key={course.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-[#751f44] transition-colors duration-200">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#751f44]/10 rounded-xl flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-[#751f44]" />
                  </div>
                  <div>
                    <span className="text-xs font-medium text-gray-500">Order: {course.order}</span>
                    <h3 className="font-bold text-gray-900">{course.name}</h3>
                    <p className="text-sm text-gray-600">{course.code}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleRemoveFeaturedCourse(course.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {activeSection === 'about' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-md p-6"
        >
          <h2 className="text-2xl font-extrabold text-gray-900 mb-6">About Program</h2>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={aboutContent.title}
                onChange={(e) => setAboutContent({ ...aboutContent, title: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={aboutContent.description}
                onChange={(e) => setAboutContent({ ...aboutContent, description: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Vision</label>
              <textarea
                value={aboutContent.vision}
                onChange={(e) => setAboutContent({ ...aboutContent, vision: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
              />
            </div>
            <button
              onClick={handleSaveAbout}
              className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-colors duration-300"
            >
              <Save className="w-5 h-5" />
              Save Changes
            </button>
          </div>
        </motion.div>
      )}

      {activeSection === 'achievements' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-md p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-extrabold text-gray-900">Achievements & Awards</h2>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#751f44] text-white rounded-xl hover:bg-[#5a1734] transition-colors duration-300">
              <Plus className="w-4 h-4" />
              Add Achievement
            </button>
          </div>
          <div className="space-y-4">
            {achievements.map((achievement) => (
              <div key={achievement.id} className="p-4 border border-gray-200 rounded-xl hover:border-[#751f44] transition-colors duration-200">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-medium text-gray-500">Order: {achievement.order}</span>
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-lg text-xs font-medium">
                        {achievement.year}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1">{achievement.title}</h3>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleRemoveAchievement(achievement.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {activeSection === 'latest-info' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-md p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-extrabold text-gray-900">Latest Info SI</h2>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#751f44] text-white rounded-xl hover:bg-[#5a1734] transition-colors duration-300">
              <Plus className="w-4 h-4" />
              Add Info
            </button>
          </div>
          <p className="text-gray-600 mb-6">Select info posts to display on homepage</p>
          <div className="space-y-3">
            {latestInfo.map((info) => (
              <div key={info.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-[#751f44] transition-colors duration-200">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Info className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <span className="text-xs font-medium text-gray-500">Order: {info.order}</span>
                    <h3 className="font-bold text-gray-900">{info.title}</h3>
                    <span className={`inline-block mt-1 px-3 py-1 rounded-lg text-xs font-medium ${
                      info.category === 'competition' ? 'bg-yellow-100 text-yellow-700' :
                      info.category === 'seminar' ? 'bg-blue-100 text-blue-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {info.category}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleRemoveLatestInfo(info.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Preview Button */}
      <div className="flex justify-end">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-6 py-3 bg-gray-800 text-white rounded-xl font-bold hover:bg-gray-900 transition-colors duration-300"
        >
          <Eye className="w-5 h-5" />
          Preview Homepage
        </a>
      </div>
    </div>
  );
}
