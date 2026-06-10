import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Briefcase,
  BookOpen,
  Award,
  Info,
  FileText,
  Eye,
  Edit,
  Trash2,
  Plus,
  Save
} from 'lucide-react';
import { toast } from 'sonner';

type Section =
  | 'featured-works'
  | 'featured-courses'
  | 'about'
  | 'achievements'
  | 'latest-info';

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
  const [activeSection, setActiveSection] =
    useState<Section>('featured-works');

  // Karya Unggulan
  const [featuredWorks, setFeaturedWorks] = useState<FeaturedWork[]>([
    {
      id: '1',
      title: 'Platform E-Commerce',
      student: 'Ahmad Rizki',
      image:
        'https://images.unsplash.com/photo-1699495592088-f63b5d1b1e83?w=600',
      order: 1
    },
    {
      id: '2',
      title: 'Sistem Manajemen Pembelajaran',
      student: 'Siti Nurhaliza',
      image:
        'https://images.unsplash.com/photo-1625108867886-e41ad7562605?w=600',
      order: 2
    },
    {
      id: '3',
      title: 'Pelacak Kesehatan Mobile',
      student: 'Dewi Lestari',
      image:
        'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600',
      order: 3
    },
  ]);

  // Mata Kuliah Unggulan
  const [featuredCourses, setFeaturedCourses] =
    useState<FeaturedCourse[]>([
      { id: '1', code: 'SI-301', name: 'Pemrograman Web', order: 1 },
      { id: '2', code: 'SI-302', name: 'Data Mining', order: 2 },
      { id: '3', code: 'SI-303', name: 'Desain UI/UX', order: 3 },
      { id: '4', code: 'SI-304', name: 'Pemrograman Mobile', order: 4 },
    ]);

  // Tentang Program Studi
  const [aboutContent, setAboutContent] = useState({
    title: 'Program Studi Sistem Informasi',
    description:
      'Program Studi Sistem Informasi merupakan program studi yang berfokus pada pengembangan dan pengelolaan sistem informasi untuk mendukung proses bisnis dan pengambilan keputusan organisasi.',
    vision:
      'Menjadi program studi unggulan dalam bidang sistem informasi yang menghasilkan lulusan berkualitas dan berdaya saing global.',
    mission: [
      'Menyelenggarakan pendidikan berkualitas di bidang sistem informasi',
      'Melakukan penelitian yang inovatif dan aplikatif',
      'Mengembangkan kemitraan dengan industri dan masyarakat',
    ]
  });

  // Prestasi
  const [achievements, setAchievements] =
    useState<Achievement[]>([
      {
        id: '1',
        title: 'Juara 1 Hackathon Nasional 2025',
        description:
          'Tim mahasiswa SI meraih juara 1 pada kompetisi hackathon tingkat nasional',
        year: '2025',
        order: 1
      },
      {
        id: '2',
        title: 'Akreditasi A BAN-PT',
        description:
          'Program Studi Sistem Informasi mendapat akreditasi A dari BAN-PT',
        year: '2024',
        order: 2
      },
      {
        id: '3',
        title: 'Penghargaan Best Paper IEEE Conference',
        description:
          'Paper penelitian dosen SI meraih penghargaan Best Paper',
        year: '2024',
        order: 3
      },
    ]);

  // Informasi Terbaru
  const [latestInfo, setLatestInfo] =
    useState<LatestInfo[]>([
      {
        id: '1',
        title: 'Kompetisi Hackathon Nasional 2026',
        category: 'competition',
        order: 1
      },
      {
        id: '2',
        title: 'Seminar Nasional AI & Machine Learning',
        category: 'seminar',
        order: 2
      },
      {
        id: '3',
        title: 'Lowongan Software Engineer - Tokopedia',
        category: 'job',
        order: 3
      },
    ]);

  const sections = [
    {
      id: 'featured-works' as Section,
      label: 'Karya Unggulan',
      icon: Briefcase,
      count: featuredWorks.length
    },
    {
      id: 'featured-courses' as Section,
      label: 'Mata Kuliah Unggulan',
      icon: BookOpen,
      count: featuredCourses.length
    },
    {
      id: 'about' as Section,
      label: 'Tentang Program',
      icon: FileText,
      count: 1
    },
    {
      id: 'achievements' as Section,
      label: 'Prestasi',
      icon: Award,
      count: achievements.length
    },
    {
      id: 'latest-info' as Section,
      label: 'Informasi Terbaru',
      icon: Info,
      count: latestInfo.length
    },
  ];

  const handleRemoveFeaturedWork = (id: string) => {
    setFeaturedWorks(featuredWorks.filter(w => w.id !== id));
    toast.success('Karya unggulan berhasil dihapus!');
  };

  const handleRemoveFeaturedCourse = (id: string) => {
    setFeaturedCourses(featuredCourses.filter(c => c.id !== id));
    toast.success('Mata kuliah unggulan berhasil dihapus!');
  };

  const handleRemoveAchievement = (id: string) => {
    setAchievements(achievements.filter(a => a.id !== id));
    toast.success('Prestasi berhasil dihapus!');
  };

  const handleRemoveLatestInfo = (id: string) => {
    setLatestInfo(latestInfo.filter(i => i.id !== id));
    toast.success('Informasi berhasil dihapus!');
  };

  const handleSaveAbout = () => {
    toast.success('Bagian program berhasil diperbarui!');
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900">
          Manajemen Beranda
        </h1>

        <p className="text-gray-600 mt-1">
          Kelola konten yang ditampilkan pada halaman beranda
        </p>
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

              <p className="font-bold text-sm">
                {section.label}
              </p>

              <p className="text-xs mt-1 opacity-80">
                {section.count} item
              </p>
            </motion.button>
          );
        })}
      </div>

      {/* Karya Unggulan */}
      {activeSection === 'featured-works' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-md p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-extrabold text-gray-900">
              Karya Unggulan
            </h2>

            <button className="flex items-center gap-2 px-4 py-2 bg-[#751f44] text-white rounded-xl hover:bg-[#5a1734] transition-colors duration-300">
              <Plus className="w-4 h-4" />
              Tambah Karya
            </button>
          </div>

          <p className="text-gray-600 mb-6">
            Pilih proyek mahasiswa yang akan ditampilkan pada halaman beranda
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredWorks.map((work) => (
              <div
                key={work.id}
                className="border border-gray-200 rounded-xl overflow-hidden hover:border-[#751f44] transition-colors duration-200"
              >
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-40 object-cover"
                />

                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-gray-500">
                      Urutan: {work.order}
                    </span>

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

                  <h3 className="font-bold text-gray-900">
                    {work.title}
                  </h3>

                  <p className="text-sm text-gray-600">
                    oleh {work.student}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Mata Kuliah Unggulan */}
      {activeSection === 'featured-courses' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-md p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-extrabold text-gray-900">
              Mata Kuliah Unggulan
            </h2>

            <button className="flex items-center gap-2 px-4 py-2 bg-[#751f44] text-white rounded-xl hover:bg-[#5a1734] transition-colors duration-300">
              <Plus className="w-4 h-4" />
              Tambah Mata Kuliah
            </button>
          </div>

          <p className="text-gray-600 mb-6">
            Pilih mata kuliah yang ingin ditampilkan di halaman beranda
          </p>

          <div className="space-y-3">
            {featuredCourses.map((course) => (
              <div
                key={course.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-[#751f44] transition-colors duration-200"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#751f44]/10 rounded-xl flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-[#751f44]" />
                  </div>

                  <div>
                    <span className="text-xs font-medium text-gray-500">
                      Urutan: {course.order}
                    </span>

                    <h3 className="font-bold text-gray-900">
                      {course.name}
                    </h3>

                    <p className="text-sm text-gray-600">
                      {course.code}
                    </p>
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
    </div>
  );
}