import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Award, Code, User, BookOpen, ExternalLink, Github } from 'lucide-react';

const projectsData = {
  1: {
    id: 1,
    title: 'E-Commerce Platform',
    student: 'Ahmad Rizki',
    nim: '2021001',
    grade: 'A',
    course: 'Pemrograman Web',
    courseId: 1,
    semester: '2024/1',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1699495592088-f63b5d1b1e83?w=1200',
    tools: ['React', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS'],
    description: 'Platform e-commerce full-stack dengan fitur lengkap termasuk shopping cart, payment gateway integration, admin dashboard untuk manajemen produk, sistem autentikasi, dan responsive design. Proyek ini mengimplementasikan best practices dalam pengembangan web modern.',
    features: [
      'User authentication dan authorization dengan JWT',
      'Shopping cart dengan localStorage persistence',
      'Payment gateway integration (Midtrans)',
      'Admin dashboard untuk CRUD produk dan orders',
      'Real-time order tracking',
      'Product search dan filtering',
      'Responsive design untuk mobile dan desktop',
      'Image upload dengan Cloudinary',
      'Email notification untuk order confirmation'
    ],
    technologies: {
      Frontend: ['React 18', 'React Router', 'Tailwind CSS', 'Axios', 'React Query'],
      Backend: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT'],
      Tools: ['Git', 'Postman', 'VS Code', 'Vercel', 'MongoDB Atlas']
    },
    screenshots: [
      { url: 'https://images.unsplash.com/photo-1699495592088-f63b5d1b1e83?w=800', caption: 'Homepage' },
      { url: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800', caption: 'Product Catalog' },
      { url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800', caption: 'Shopping Cart' },
      { url: 'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=800', caption: 'Admin Dashboard' }
    ],
    challenges: 'Implementasi payment gateway dan state management untuk shopping cart yang kompleks',
    learning: 'Memahami arsitektur full-stack, RESTful API design, dan deployment ke production',
    demoUrl: '#',
    githubUrl: '#'
  },
  2: {
    id: 2,
    title: 'Learning Management System',
    student: 'Siti Nurhaliza',
    nim: '2021002',
    grade: 'A',
    course: 'Pemrograman Web',
    courseId: 1,
    semester: '2024/1',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1625108867886-e41ad7562605?w=1200',
    tools: ['Vue.js', 'Express', 'PostgreSQL', 'Socket.io', 'Bootstrap'],
    description: 'Learning Management System yang memungkinkan dosen untuk mengelola kursus online, membuat assignment, quiz, dan melakukan penilaian. Mahasiswa dapat mengakses materi, submit tugas, dan melihat progress belajar mereka.',
    features: [
      'Multi-role system (Admin, Dosen, Mahasiswa)',
      'Course management dengan video dan PDF upload',
      'Assignment dan quiz dengan auto-grading',
      'Real-time chat dengan Socket.io',
      'Progress tracking dan analytics',
      'Grade calculator dan reporting',
      'Calendar untuk jadwal kelas',
      'Discussion forum per course',
      'Notification system'
    ],
    technologies: {
      Frontend: ['Vue.js 3', 'Vuex', 'Vue Router', 'Bootstrap 5', 'Chart.js'],
      Backend: ['Express.js', 'PostgreSQL', 'Sequelize ORM', 'Socket.io', 'JWT'],
      Tools: ['Git', 'Docker', 'Railway', 'Figma']
    },
    screenshots: [
      { url: 'https://images.unsplash.com/photo-1625108867886-e41ad7562605?w=800', caption: 'Dashboard' },
      { url: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800', caption: 'Course View' },
      { url: 'https://images.unsplash.com/photo-1516397281156-ca07cf9746fc?w=800', caption: 'Assignment' },
      { url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800', caption: 'Analytics' }
    ],
    challenges: 'Implementasi real-time features dan optimasi performance untuk handle banyak user',
    learning: 'WebSocket programming, database optimization, dan microservices architecture',
    demoUrl: '#',
    githubUrl: '#'
  },
  3: {
    id: 3,
    title: 'Social Media Dashboard',
    student: 'Budi Santoso',
    nim: '2021003',
    grade: 'A-',
    course: 'Pemrograman Web',
    courseId: 1,
    semester: '2024/1',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1766297247924-6638d54e7c89?w=1200',
    tools: ['React', 'Firebase', 'Chart.js', 'Material-UI', 'Redux'],
    description: 'Dashboard analytics untuk social media management yang mengintegrasikan data dari berbagai platform (Instagram, Twitter, Facebook). Menampilkan metrics, engagement rate, dan insights untuk content strategy.',
    features: [
      'Multi-platform integration',
      'Real-time analytics dashboard',
      'Engagement metrics visualization',
      'Content scheduling',
      'Hashtag performance tracking',
      'Audience demographics analysis',
      'Export reports to PDF/Excel',
      'Dark mode support',
      'Customizable widgets'
    ],
    technologies: {
      Frontend: ['React', 'Redux Toolkit', 'Material-UI', 'Chart.js', 'Recharts'],
      Backend: ['Firebase', 'Cloud Functions', 'Firestore', 'Firebase Auth'],
      Tools: ['Git', 'Figma', 'Vercel', 'Postman']
    },
    screenshots: [
      { url: 'https://images.unsplash.com/photo-1766297247924-6638d54e7c89?w=800', caption: 'Overview Dashboard' },
      { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800', caption: 'Analytics' },
      { url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800', caption: 'Engagement Metrics' },
      { url: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?w=800', caption: 'Content Calendar' }
    ],
    challenges: 'Integrasi dengan multiple social media APIs dan data visualization',
    learning: 'Data analytics, chart libraries, dan third-party API integration',
    demoUrl: '#',
    githubUrl: '#'
  },
  4: {
    id: 4,
    title: 'Blog Platform',
    student: 'Dewi Lestari',
    nim: '2021004',
    grade: 'A',
    course: 'Pemrograman Web',
    courseId: 1,
    semester: '2024/1',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1565841327951-0c5ccc52cb26?w=1200',
    tools: ['Next.js', 'Prisma', 'PostgreSQL', 'Markdown', 'Vercel'],
    description: 'Platform blog modern dengan markdown editor, SEO optimization, comment system, dan analytics. Menggunakan Next.js untuk SSR/SSG dan optimasi performa.',
    features: [
      'Markdown editor dengan preview',
      'SEO optimization dengan metadata',
      'Static Site Generation (SSG)',
      'Comment system dengan moderation',
      'Tag dan category management',
      'Search functionality',
      'Related posts recommendation',
      'Reading time estimation',
      'Social sharing buttons'
    ],
    technologies: {
      Frontend: ['Next.js 14', 'React', 'Tailwind CSS', 'MDX', 'React Markdown'],
      Backend: ['Next.js API Routes', 'Prisma ORM', 'PostgreSQL', 'NextAuth'],
      Tools: ['Git', 'Vercel', 'Prisma Studio', 'VS Code']
    },
    screenshots: [
      { url: 'https://images.unsplash.com/photo-1565841327951-0c5ccc52cb26?w=800', caption: 'Homepage' },
      { url: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800', caption: 'Blog Post' },
      { url: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800', caption: 'Editor' },
      { url: 'https://images.unsplash.com/photo-1432821596592-e2c18b78144f?w=800', caption: 'Dashboard' }
    ],
    challenges: 'SEO optimization dan implementasi SSG untuk performa optimal',
    learning: 'Next.js advanced features, SEO best practices, dan markdown processing',
    demoUrl: '#',
    githubUrl: '#'
  }
};

export function ProjectDetailPage() {
  const { id } = useParams();
 const projectId = Number(id);

const project =
  projectsData[projectId as keyof typeof projectsData] ||
  projectsData[1];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link
          to={`/courses/${project.courseId}`}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-[#751f44] transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          Kembali ke {project.course}
        </Link>
      </div>

      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="px-4 py-2 bg-[#751f44] text-white rounded-full font-bold">
                  Grade: {project.grade}
                </span>
                <span className="px-4 py-2 bg-white/20 backdrop-blur-md text-white rounded-full font-medium">
                  {project.semester}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
                {project.title}
              </h1>
              <div className="flex flex-wrap gap-6 text-white/90">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  <span className="font-medium">{project.student}</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  <span>{project.course}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>{project.year}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-extrabold text-gray-900 mb-4">Deskripsi Project</h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                {project.description}
              </p>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Fitur Utama</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                    className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-[#751f44]/5 transition-colors duration-200"
                  >
                    <div className="w-6 h-6 bg-[#751f44] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">✓</span>
                    </div>
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Technologies */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Teknologi yang Digunakan</h2>
              <div className="space-y-6">
                {Object.entries(project.technologies).map(([category, techs]) => (
                  <div key={category}>
                    <h3 className="text-lg font-bold text-gray-900 mb-3">{category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {techs.map((tech) => (
                        <span
                          key={tech}
                          className="px-4 py-2 bg-gradient-to-r from-[#751f44]/10 to-[#9a2857]/10 text-[#751f44] rounded-lg text-sm font-bold border border-[#751f44]/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Screenshots */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Screenshots</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.screenshots.map((screenshot, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                    className="group relative overflow-hidden rounded-xl border-2 border-gray-200 hover:border-[#751f44] transition-all duration-300"
                  >
                    <img
                      src={screenshot.url}
                      alt={screenshot.caption}
                      className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <p className="text-white font-medium">{screenshot.caption}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Challenges & Learning */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Tantangan & Pembelajaran</h2>
              <div className="space-y-4">
                <div className="p-4 bg-orange-50 rounded-xl border-l-4 border-orange-500">
                  <h3 className="font-bold text-gray-900 mb-2">Tantangan</h3>
                  <p className="text-gray-700">{project.challenges}</p>
                </div>
                <div className="p-4 bg-green-50 rounded-xl border-l-4 border-green-500">
                  <h3 className="font-bold text-gray-900 mb-2">Pembelajaran</h3>
                  <p className="text-gray-700">{project.learning}</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Project Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-lg p-6 sticky top-24"
            >
              <h3 className="text-xl font-extrabold text-gray-900 mb-4">Info Project</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <User className="w-5 h-5 text-[#751f44]" />
                  <div>
                    <p className="text-xs text-gray-500">Mahasiswa</p>
                    <p className="font-bold text-gray-900">{project.student}</p>
                    <p className="text-sm text-gray-600">{project.nim}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <BookOpen className="w-5 h-5 text-[#751f44]" />
                  <div>
                    <p className="text-xs text-gray-500">Mata Kuliah</p>
                    <p className="font-bold text-gray-900">{project.course}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Award className="w-5 h-5 text-[#751f44]" />
                  <div>
                    <p className="text-xs text-gray-500">Grade</p>
                    <p className="font-bold text-gray-900 text-2xl">{project.grade}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Calendar className="w-5 h-5 text-[#751f44]" />
                  <div>
                    <p className="text-xs text-gray-500">Semester</p>
                    <p className="font-bold text-gray-900">{project.semester}</p>
                  </div>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Code className="w-5 h-5 text-[#751f44]" />
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1.5 bg-[#751f44]/10 text-[#751f44] rounded-lg text-xs font-bold"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
                <a
                  href={project.demoUrl}
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-colors duration-300"
                >
                  <ExternalLink className="w-5 h-5" />
                  Live Demo
                </a>
                <a
                  href={project.githubUrl}
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors duration-300"
                >
                  <Github className="w-5 h-5" />
                  GitHub Repo
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
