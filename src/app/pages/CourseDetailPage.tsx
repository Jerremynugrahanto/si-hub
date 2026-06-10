import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Users, Code, BookOpen, Globe } from 'lucide-react';

const courseData = {
  1: {
    name: 'Pemrograman Web',
    lecturer: 'Dr. Andi Wijaya',
    semester: '2024/1',
    credits: '3 SKS',
    description: 'Mata kuliah ini membahas tentang pengembangan aplikasi web modern menggunakan HTML, CSS, JavaScript, dan framework seperti React. Mahasiswa akan belajar membuat website responsif, interaktif, dan user-friendly dengan menerapkan best practices dalam web development.',
    tools: ['React', 'Node.js', 'Tailwind CSS', 'MongoDB', 'Express.js', 'Git'],
    icon: '💻',
    cover: 'https://images.unsplash.com/photo-1640163561331-1b68a6474957?w=1200',
    learningOutcomes: [
      'Mampu mengembangkan aplikasi web full-stack dengan React dan Node.js',
      'Memahami konsep RESTful API dan implementasinya',
      'Menguasai responsive design dengan Tailwind CSS',
      'Mampu melakukan version control dengan Git',
      'Memahami deployment dan hosting aplikasi web'
    ],
    syllabus: [
      { week: 1, topic: 'Pengenalan Web Development & HTML5', description: 'Fundamental HTML dan struktur dokumen web' },
      { week: 2, topic: 'CSS3 & Responsive Design', description: 'Styling modern dengan CSS Grid dan Flexbox' },
      { week: 3, topic: 'JavaScript Fundamentals', description: 'ES6+, DOM manipulation, dan event handling' },
      { week: 4, topic: 'React Basics', description: 'Components, props, state, dan lifecycle' },
      { week: 5, topic: 'React Hooks & Router', description: 'useState, useEffect, dan routing' },
      { week: 6, topic: 'Backend dengan Node.js', description: 'Express.js dan RESTful API' },
      { week: 7, topic: 'Database & MongoDB', description: 'NoSQL database dan Mongoose ODM' },
      { week: 8, topic: 'UTS - Ujian Tengah Semester', description: 'Evaluasi materi minggu 1-7' },
      { week: 9, topic: 'Authentication & Authorization', description: 'JWT, sessions, dan security' },
      { week: 10, topic: 'State Management', description: 'Context API dan Redux basics' },
      { week: 11, topic: 'File Upload & Storage', description: 'Multer dan cloud storage integration' },
      { week: 12, topic: 'Testing & Debugging', description: 'Jest, React Testing Library' },
      { week: 13, topic: 'Deployment & CI/CD', description: 'Vercel, Netlify, dan GitHub Actions' },
      { week: 14, topic: 'Final Project Presentation', description: 'Presentasi project akhir' },
    ],
    projects: [
      { id: 1, title: 'E-Commerce Platform', student: 'Ahmad Rizki', grade: 'A', image: 'https://images.unsplash.com/photo-1699495592088-f63b5d1b1e83?w=600', tools: ['React', 'Node.js'], description: 'Platform e-commerce dengan cart, payment gateway, dan admin dashboard' },
      { id: 2, title: 'Learning Management System', student: 'Siti Nurhaliza', grade: 'A', image: 'https://images.unsplash.com/photo-1625108867886-e41ad7562605?w=600', tools: ['Vue.js', 'Express'], description: 'LMS untuk mengelola kursus online, assignment, dan quiz' },
      { id: 3, title: 'Social Media Dashboard', student: 'Budi Santoso', grade: 'A-', image: 'https://images.unsplash.com/photo-1766297247924-6638d54e7c89?w=600', tools: ['React', 'Firebase'], description: 'Dashboard analytics untuk social media management' },
      { id: 4, title: 'Blog Platform', student: 'Dewi Lestari', grade: 'A', image: 'https://images.unsplash.com/photo-1565841327951-0c5ccc52cb26?w=600', tools: ['Next.js', 'Prisma'], description: 'Platform blog dengan markdown editor dan SEO optimization' },
    ],
  },
  2: {
    name: 'Data Mining',
    lecturer: 'Prof. Sri Mulyani',
    semester: '2024/1',
    credits: '3 SKS',
    description: 'Mata kuliah ini membahas teknik-teknik penambangan data untuk mengekstrak informasi dan pola dari dataset besar. Mahasiswa akan belajar algoritma klasifikasi, clustering, association rules, dan preprocessing data menggunakan Python.',
    tools: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Jupyter Notebook', 'NumPy'],
    icon: '📊',
    cover: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200',
    learningOutcomes: [
      'Memahami konsep dan teknik data mining',
      'Mampu melakukan data preprocessing dan cleaning',
      'Menguasai algoritma klasifikasi dan clustering',
      'Mampu mengimplementasikan association rules mining',
      'Dapat melakukan visualisasi dan interpretasi hasil mining'
    ],
    syllabus: [
      { week: 1, topic: 'Pengenalan Data Mining', description: 'Konsep dasar dan aplikasi data mining' },
      { week: 2, topic: 'Data Preprocessing', description: 'Cleaning, transformation, dan reduction' },
      { week: 3, topic: 'Classification: Decision Tree', description: 'Algoritma C4.5 dan CART' },
      { week: 4, topic: 'Classification: Naive Bayes', description: 'Probabilistic classification' },
      { week: 5, topic: 'Classification: KNN & SVM', description: 'Instance-based dan kernel methods' },
      { week: 6, topic: 'Clustering: K-Means', description: 'Partitional clustering algorithms' },
      { week: 7, topic: 'Clustering: Hierarchical', description: 'Agglomerative dan divisive clustering' },
      { week: 8, topic: 'UTS - Ujian Tengah Semester', description: 'Evaluasi materi minggu 1-7' },
      { week: 9, topic: 'Association Rules: Apriori', description: 'Frequent pattern mining' },
      { week: 10, topic: 'Association Rules: FP-Growth', description: 'Advanced pattern mining' },
      { week: 11, topic: 'Text Mining', description: 'NLP dan sentiment analysis' },
      { week: 12, topic: 'Model Evaluation', description: 'Accuracy, precision, recall, F1-score' },
      { week: 13, topic: 'Advanced Topics', description: 'Deep learning dan neural networks intro' },
      { week: 14, topic: 'Final Project Presentation', description: 'Presentasi project akhir' },
    ],
    projects: [
      { id: 1, title: 'Customer Segmentation Analysis', student: 'Rina Kusuma', grade: 'A', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600', tools: ['Python', 'K-Means'], description: 'Segmentasi pelanggan e-commerce berdasarkan behavior' },
      { id: 2, title: 'Movie Recommendation System', student: 'Eko Prasetyo', grade: 'A-', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600', tools: ['Collaborative Filtering'], description: 'Sistem rekomendasi film menggunakan collaborative filtering' },
      { id: 3, title: 'Credit Risk Prediction', student: 'Maya Anggraini', grade: 'A', image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600', tools: ['Random Forest', 'XGBoost'], description: 'Prediksi risiko kredit dengan ensemble methods' },
    ],
  },
  3: {
    name: 'UI/UX Design',
    lecturer: 'Ir. Bambang Hermanto',
    semester: '2024/1',
    credits: '3 SKS',
    description: 'Mata kuliah ini fokus pada prinsip-prinsip desain antarmuka pengguna dan pengalaman pengguna. Mahasiswa akan mempelajari user research, wireframing, prototyping, usability testing, dan design systems menggunakan tools modern seperti Figma.',
    tools: ['Figma', 'Adobe XD', 'Miro', 'Maze', 'InVision', 'Sketch'],
    icon: '🎨',
    cover: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200',
    learningOutcomes: [
      'Memahami prinsip-prinsip User-Centered Design',
      'Mampu melakukan user research dan usability testing',
      'Menguasai tools prototyping modern (Figma, Adobe XD)',
      'Mampu membuat design system yang konsisten',
      'Dapat menerapkan accessibility dan inclusive design'
    ],
    syllabus: [
      { week: 1, topic: 'Introduction to UI/UX', description: 'Perbedaan UI dan UX, design thinking' },
      { week: 2, topic: 'User Research Methods', description: 'Interviews, surveys, personas' },
      { week: 3, topic: 'Information Architecture', description: 'Sitemap, user flow, navigation' },
      { week: 4, topic: 'Wireframing', description: 'Low-fidelity dan high-fidelity wireframes' },
      { week: 5, topic: 'Visual Design Principles', description: 'Color theory, typography, layout' },
      { week: 6, topic: 'Prototyping dengan Figma', description: 'Interactive prototypes dan micro-interactions' },
      { week: 7, topic: 'Design Systems', description: 'Components library dan design tokens' },
      { week: 8, topic: 'UTS - Ujian Tengah Semester', description: 'Evaluasi materi minggu 1-7' },
      { week: 9, topic: 'Usability Testing', description: 'Testing methods dan heuristic evaluation' },
      { week: 10, topic: 'Mobile UI Design', description: 'iOS dan Android design guidelines' },
      { week: 11, topic: 'Responsive Design', description: 'Adaptive layouts dan breakpoints' },
      { week: 12, topic: 'Accessibility & Inclusive Design', description: 'WCAG guidelines dan best practices' },
      { week: 13, topic: 'Portfolio & Case Study', description: 'Presenting design work professionally' },
      { week: 14, topic: 'Final Project Presentation', description: 'Presentasi project akhir' },
    ],
    projects: [
      { id: 1, title: 'Food Delivery App Redesign', student: 'Indah Permata', grade: 'A', image: 'https://images.unsplash.com/photo-1565841470102-00a33d431e3f?w=600', tools: ['Figma', 'Maze'], description: 'Redesign aplikasi food delivery dengan fokus pada UX' },
      { id: 2, title: 'Banking App UI', student: 'Farhan Ahmad', grade: 'A', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600', tools: ['Figma', 'Adobe XD'], description: 'Design sistem untuk mobile banking app' },
      { id: 3, title: 'E-Learning Platform', student: 'Putri Rahayu', grade: 'A-', image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=600', tools: ['Figma', 'InVision'], description: 'Platform pembelajaran online dengan gamification' },
    ],
  },
  4: {
    name: 'Mobile Programming',
    lecturer: 'Dr. Dewi Lestari',
    semester: '2024/1',
    credits: '3 SKS',
    description: 'Mata kuliah ini mengajarkan pengembangan aplikasi mobile cross-platform menggunakan React Native dan Flutter. Mahasiswa akan belajar membuat aplikasi iOS dan Android dengan satu codebase, integrasi API, state management, dan deployment ke app stores.',
    tools: ['React Native', 'Flutter', 'Dart', 'Firebase', 'Expo', 'Redux'],
    icon: '📱',
    cover: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200',
    learningOutcomes: [
      'Mampu mengembangkan aplikasi mobile cross-platform',
      'Memahami lifecycle dan navigation di mobile apps',
      'Menguasai state management di React Native/Flutter',
      'Mampu integrasi dengan native modules dan APIs',
      'Dapat melakukan deployment ke Google Play dan App Store'
    ],
    syllabus: [
      { week: 1, topic: 'Intro to Mobile Development', description: 'Native vs cross-platform development' },
      { week: 2, topic: 'React Native Basics', description: 'Components, props, state' },
      { week: 3, topic: 'Styling & Layout', description: 'Flexbox dan responsive design' },
      { week: 4, topic: 'Navigation', description: 'React Navigation dan stack navigator' },
      { week: 5, topic: 'State Management', description: 'Context API dan Redux' },
      { week: 6, topic: 'API Integration', description: 'Fetch, Axios, dan async operations' },
      { week: 7, topic: 'Local Storage', description: 'AsyncStorage dan SQLite' },
      { week: 8, topic: 'UTS - Ujian Tengah Semester', description: 'Evaluasi materi minggu 1-7' },
      { week: 9, topic: 'Camera & Media', description: 'Image picker, camera access' },
      { week: 10, topic: 'Push Notifications', description: 'Firebase Cloud Messaging' },
      { week: 11, topic: 'Maps & Location', description: 'Google Maps integration' },
      { week: 12, topic: 'Performance Optimization', description: 'Memoization, lazy loading' },
      { week: 13, topic: 'Testing & Deployment', description: 'Jest, Detox, app store submission' },
      { week: 14, topic: 'Final Project Presentation', description: 'Presentasi project akhir' },
    ],
    projects: [
      { id: 1, title: 'Expense Tracker App', student: 'Rudi Hartono', grade: 'A', image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600', tools: ['React Native', 'Firebase'], description: 'Aplikasi pencatat keuangan dengan chart dan notifications' },
      { id: 2, title: 'Fitness Tracker', student: 'Anisa Rahma', grade: 'A-', image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600', tools: ['Flutter', 'Dart'], description: 'Aplikasi tracking workout dan kalori' },
      { id: 3, title: 'Recipe Sharing App', student: 'Hendra Wijaya', grade: 'A', image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600', tools: ['React Native', 'Redux'], description: 'Social media untuk berbagi resep masakan' },
    ],
  },
  5: {
    name: 'Database Systems',
    lecturer: 'Prof. Hadi Santoso',
    semester: '2024/1',
    credits: '3 SKS',
    description: 'Mata kuliah ini membahas konsep database relasional, SQL, normalisasi, indexing, transactions, dan query optimization. Mahasiswa akan belajar design database yang efisien serta penggunaan PostgreSQL dan MySQL untuk aplikasi real-world.',
    tools: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'Redis', 'DBeaver'],
    icon: '🗄️',
    cover: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=1200',
    learningOutcomes: [
      'Memahami konsep database relasional dan ER diagram',
      'Menguasai SQL untuk DDL, DML, dan query complex',
      'Mampu melakukan normalisasi database',
      'Memahami indexing dan query optimization',
      'Dapat mengelola transactions dan concurrency control'
    ],
    syllabus: [
      { week: 1, topic: 'Introduction to Databases', description: 'DBMS, relational model, history' },
      { week: 2, topic: 'ER Diagrams', description: 'Entity-relationship modeling' },
      { week: 3, topic: 'Relational Model', description: 'Tables, keys, relationships' },
      { week: 4, topic: 'SQL Basics: DDL & DML', description: 'CREATE, INSERT, UPDATE, DELETE' },
      { week: 5, topic: 'SQL Queries', description: 'SELECT, JOIN, aggregations' },
      { week: 6, topic: 'Normalization', description: '1NF, 2NF, 3NF, BCNF' },
      { week: 7, topic: 'Indexing', description: 'B-tree, hash, performance tuning' },
      { week: 8, topic: 'UTS - Ujian Tengah Semester', description: 'Evaluasi materi minggu 1-7' },
      { week: 9, topic: 'Transactions & ACID', description: 'Transaction management' },
      { week: 10, topic: 'Concurrency Control', description: 'Locking, deadlock prevention' },
      { week: 11, topic: 'Query Optimization', description: 'Execution plans, cost-based optimization' },
      { week: 12, topic: 'NoSQL Databases', description: 'MongoDB, document stores' },
      { week: 13, topic: 'Database Security', description: 'Authentication, authorization, encryption' },
      { week: 14, topic: 'Final Project Presentation', description: 'Presentasi project akhir' },
    ],
    projects: [
      { id: 1, title: 'Hospital Management System DB', student: 'Taufik Rahman', grade: 'A', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600', tools: ['PostgreSQL'], description: 'Database design untuk sistem manajemen rumah sakit' },
      { id: 2, title: 'E-Commerce Database', student: 'Lisa Andriani', grade: 'A', image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600', tools: ['MySQL'], description: 'Database e-commerce dengan inventory dan order management' },
    ],
  },
};

export function CourseDetailPage() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('description');

  const courseId = Number(id) as keyof typeof courseData;

  const course = courseData[courseId] || courseData[1];

  const tabs = [
    { id: 'description', label: 'Tentang Mata Kuliah', icon: BookOpen },
    { id: 'projects', label: 'Student Projects', icon: Code },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-[#751f44] transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          Kembali ke Mata Kuliah
        </Link>
      </div>

      {/* Cover Image */}
      <div className="relative h-80 overflow-hidden">
        <img
          src={course.cover}
          alt={course.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-4xl">
                  {course.icon}
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2">
                    {course.name}
                  </h1>
                  <p className="text-white/90 text-lg">{course.lecturer}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 text-white/90">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>{course.semester}</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  <span>{course.credits}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span>{course.projects.length} Projects</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 bg-white rounded-2xl p-4 shadow-md">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 font-bold rounded-xl transition-all duration-300 flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'bg-[#751f44] text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {activeTab === 'description' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-extrabold text-gray-900 mb-4">Tentang Mata Kuliah</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                {course.description}
              </p>
            </motion.div>
          )}

          {activeTab === 'projects' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-extrabold text-gray-900 mb-4">Project Mahasiswa</h2>

              {/* Info Banner */}
              <div className="mb-8 p-4 bg-gradient-to-r from-blue-50 to-green-50 border border-blue-200 rounded-xl flex items-start gap-3">
                <Globe className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-900 mb-1">
                    Project yang Dipublikasikan oleh Mahasiswa
                  </p>
                  <p className="text-xs text-gray-600">
                    Berikut adalah project-project terbaik yang telah dikerjakan dan dipublikasikan oleh mahasiswa di mata kuliah ini. Mahasiswa dapat memilih untuk mempublikasikan project mereka ke halaman publik ini melalui dashboard mereka.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {course.projects.map((project, index) => (
                  <Link
                    to={`/projects/${project.id}`}
                    key={project.id}
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="group bg-gray-50 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-200 cursor-pointer"
                    >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="flex items-center gap-1 px-3 py-1.5 bg-green-500 text-white rounded-full text-xs font-bold shadow-lg">
                          <Globe className="w-3 h-3" />
                          Public
                        </span>
                      </div>
                      <div className="absolute top-4 right-4">
                        <span className="px-4 py-2 bg-white rounded-full font-bold text-[#751f44] shadow-lg">
                          Grade: {project.grade}
                        </span>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-extrabold text-gray-900 mb-2 group-hover:text-[#751f44] transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-gray-600 mb-3 font-medium">oleh {project.student}</p>
                      {project.description && (
                        <p className="text-gray-700 text-sm mb-4">{project.description}</p>
                      )}
                      <div className="flex flex-wrap gap-2">
                        {project.tools.map((tool) => (
                          <span
                            key={tool}
                            className="px-3 py-1 bg-[#751f44]/10 text-[#751f44] rounded-full text-xs font-bold"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
