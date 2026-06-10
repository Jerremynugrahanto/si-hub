import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, Mail, Phone, MapPin, Award, BookOpen, Users, Calendar, ExternalLink, FileText } from 'lucide-react';
import pakWahyu from '../../assets/lecturer/pakwahyu.png';
import pakHendra from '../../assets/lecturer/pakhendra.png';
import buAfifah from '../../assets/lecturer/buafifah.png';
import pakGufron from '../../assets/lecturer/pakgufron.png';
import pakMasri from '../../assets/lecturer/pakmasri.png';
import pakRido from '../../assets/lecturer/pakrido.png';

const lecturersData = {
  1: {
    id: 1,
    name: 'Wahyu Tisno Atmojo., S.Kom., M.Kom.',
    title: 'Ketua Program Studi',
    expertise: 'Web Development, Software Engineering, Mobile Development',
    image: pakWahyu,
    email: 'wahyu.tisno@pradita.ac.id',
    phone: '+62 812-3456-7890',
    office: 'Gedung Informatika Lt. 3, Ruang 301',
    education: [
      { degree: 'S3 Ilmu Komputer', institution: 'Institut Teknologi Bandung', year: '2018' },
      { degree: 'S2 Teknik Informatika', institution: 'Universitas Indonesia', year: '2012' },
      { degree: 'S1 Sistem Informasi', institution: 'Universitas Gadjah Mada', year: '2008' }
    ],
    research: [
      'Progressive Web Applications',
      'Microservices Architecture',
      'Cloud-Native Development',
      'Software Quality Assurance'
    ],
    publications: [
      { title: 'Optimizing React Performance in Large-Scale Applications', year: '2024', journal: 'IEEE Transactions on Software Engineering' },
      { title: 'Microservices Design Patterns for E-Commerce', year: '2023', journal: 'Journal of Web Engineering' },
      { title: 'Cloud-Native Architecture Best Practices', year: '2022', journal: 'ACM Computing Surveys' }
    ],
    courses: [
      { code: 'SI-301', name: 'Pemrograman Web', semester: 'Genap 2024/2025' },
      { code: 'SI-405', name: 'Software Engineering', semester: 'Genap 2024/2025' },
      { code: 'SI-502', name: 'Cloud Computing', semester: 'Ganjil 2024/2025' }
    ],
    achievements: [
      'Best Lecturer Award 2023',
      'Research Grant Winner - Kemenristekdikti 2022',
      'Outstanding Paper Award - ICSE 2021'
    ],
    bio: 'Dr. Andi Wijaya adalah Ketua Program Studi Sistem Informasi dengan lebih dari 15 tahun pengalaman dalam bidang pengembangan perangkat lunak dan pendidikan. Beliau aktif dalam penelitian tentang arsitektur aplikasi modern, cloud computing, dan software engineering practices. Sebelum menjadi akademisi, beliau bekerja sebagai Senior Software Architect di perusahaan teknologi multinasional.',
    schedule: [
      { day: 'Senin', time: '08:00 - 10:00', activity: 'Konsultasi Mahasiswa' },
      { day: 'Rabu', time: '13:00 - 15:00', activity: 'Office Hour' },
      { day: 'Jumat', time: '10:00 - 12:00', activity: 'Bimbingan Skripsi' }
    ]
  },
  2: {
    id: 2,
    name: 'Hendra Mayatopani, S.T.,M.M.SI.',
    title: 'Dosen Senior',
    expertise: 'Data Mining, Machine Learning',
    image: pakHendra,
    email: 'hendra.mayatopani@pradita.ac.id',
    phone: '+62 813-4567-8901',
    office: 'Gedung Informatika Lt. 3, Ruang 305',
    education: [
      { degree: 'S3 Computer Science', institution: 'Stanford University, USA', year: '2015' },
      { degree: 'S2 Data Science', institution: 'National University of Singapore', year: '2010' },
      { degree: 'S1 Matematika', institution: 'Institut Teknologi Bandung', year: '2006' }
    ],
    research: [
      'Deep Learning for Healthcare',
      'Natural Language Processing',
      'Big Data Analytics',
      'Predictive Modeling'
    ],
    publications: [
      { title: 'Deep Learning Approaches for Medical Diagnosis', year: '2024', journal: 'Nature Machine Intelligence' },
      { title: 'Sentiment Analysis using Transformer Models', year: '2023', journal: 'Journal of Machine Learning Research' },
      { title: 'Big Data Processing with Distributed Computing', year: '2022', journal: 'ACM Transactions on Database Systems' }
    ],
    courses: [
      { code: 'SI-302', name: 'Data Mining', semester: 'Genap 2024/2025' },
      { code: 'SI-403', name: 'Machine Learning', semester: 'Genap 2024/2025' },
      { code: 'SI-501', name: 'Deep Learning', semester: 'Ganjil 2024/2025' }
    ],
    achievements: [
      'Professor of the Year 2023',
      'International Research Collaboration Award 2022',
      'Best Paper Award - NeurIPS 2021',
      'Google Research Grant 2020'
    ],
    bio: 'Prof. Sri Mulyani adalah profesor senior dengan keahlian di bidang data mining dan machine learning. Beliau telah mempublikasikan lebih dari 50 paper di jurnal dan konferensi internasional terkemuka. Penelitiannya fokus pada aplikasi AI untuk healthcare dan natural language processing. Beliau juga aktif sebagai reviewer untuk berbagai jurnal internasional.',
    schedule: [
      { day: 'Selasa', time: '09:00 - 11:00', activity: 'Konsultasi Penelitian' },
      { day: 'Kamis', time: '14:00 - 16:00', activity: 'Office Hour' },
      { day: 'Jumat', time: '08:00 - 10:00', activity: 'Bimbingan Tesis' }
    ]
  },
  3: {
    id: 3,
    name: 'Afifah Trista Ayunda, S.Kom., M.Kom.',
    title: 'Dosen',
    expertise: 'UI/UX Design, Human-Computer Interaction',
    image: buAfifah,
    email: 'afifah.trista@pradita.ac.id',
    phone: '+62 814-5678-9012',
    office: 'Gedung Informatika Lt. 2, Ruang 205',
    education: [
      { degree: 'S2 Design Technology', institution: 'Royal College of Art, UK', year: '2017' },
      { degree: 'S1 Desain Komunikasi Visual', institution: 'Institut Teknologi Bandung', year: '2012' }
    ],
    research: [
      'User Experience Design',
      'Design Thinking Methodology',
      'Accessible Web Design',
      'Mobile Interface Design'
    ],
    publications: [
      { title: 'Designing Inclusive Digital Experiences', year: '2024', journal: 'International Journal of Human-Computer Studies' },
      { title: 'Mobile-First Design Patterns for E-Learning', year: '2023', journal: 'Journal of Educational Technology' },
      { title: 'Usability Evaluation Methods for Web Applications', year: '2022', journal: 'ACM Interactions' }
    ],
    courses: [
      { code: 'SI-303', name: 'UI/UX Design', semester: 'Genap 2024/2025' },
      { code: 'SI-404', name: 'Human-Computer Interaction', semester: 'Genap 2024/2025' },
      { code: 'SI-305', name: 'Design Thinking', semester: 'Ganjil 2024/2025' }
    ],
    achievements: [
      'Best UX Design Award - UXID Conference 2023',
      'Design Innovation Grant 2022',
      'Red Dot Design Award 2021'
    ],
    bio: 'Ir. Bambang Hermanto adalah praktisi dan akademisi di bidang UI/UX Design dengan pengalaman lebih dari 10 tahun. Beliau telah mengerjakan berbagai project desain untuk perusahaan startup dan korporat. Fokus penelitiannya adalah pada inclusive design dan accessibility, memastikan produk digital dapat digunakan oleh semua kalangan.',
    schedule: [
      { day: 'Senin', time: '13:00 - 15:00', activity: 'Design Workshop' },
      { day: 'Rabu', time: '10:00 - 12:00', activity: 'Portfolio Review' },
      { day: 'Kamis', time: '14:00 - 16:00', activity: 'Office Hour' }
    ]
  },
  4: {
    id: 4,
    name: 'Gufron S. Pd., MHSc., Phd.',
    title: 'Dosen',
    expertise: 'Mobile Development, Cloud Computing',
    image: pakGufron,
    email: 'gufron.raihan.pradita.ac.id',
    phone: '+62 815-6789-0123',
    office: 'Gedung Informatika Lt. 2, Ruang 210',
    education: [
      { degree: 'S3 Mobile Computing', institution: 'University of Melbourne, Australia', year: '2019' },
      { degree: 'S2 Teknik Informatika', institution: 'Institut Teknologi Bandung', year: '2013' },
      { degree: 'S1 Sistem Informasi', institution: 'Universitas Indonesia', year: '2009' }
    ],
    research: [
      'Cross-Platform Mobile Development',
      'Mobile App Performance Optimization',
      'Cloud-Native Mobile Apps',
      'IoT and Mobile Integration'
    ],
    publications: [
      { title: 'React Native vs Flutter: Performance Comparison', year: '2024', journal: 'Mobile Computing Journal' },
      { title: 'Optimizing Mobile Apps for Low-End Devices', year: '2023', journal: 'IEEE Mobile Computing' },
      { title: 'Cloud Backend Strategies for Mobile Applications', year: '2022', journal: 'ACM Mobile Networks' }
    ],
    courses: [
      { code: 'SI-304', name: 'Mobile Programming', semester: 'Genap 2024/2025' },
      { code: 'SI-406', name: 'Cloud Computing', semester: 'Genap 2024/2025' },
      { code: 'SI-503', name: 'IoT Development', semester: 'Ganjil 2024/2025' }
    ],
    achievements: [
      'Google Developer Expert - Mobile 2023',
      'AWS Educate Cloud Ambassador 2022',
      'Best Mobile App Award - COMPFEST 2021'
    ],
    bio: 'Dr. Dewi Lestari adalah expert di bidang mobile development dan cloud computing. Beliau memiliki sertifikasi profesional dari Google dan AWS. Penelitiannya fokus pada pengembangan aplikasi mobile yang efisien dan scalable. Beliau juga aktif sebagai speaker di berbagai conference teknologi nasional dan internasional.',
    schedule: [
      { day: 'Selasa', time: '10:00 - 12:00', activity: 'Mobile Dev Workshop' },
      { day: 'Rabu', time: '14:00 - 16:00', activity: 'Office Hour' },
      { day: 'Jumat', time: '09:00 - 11:00', activity: 'Project Consultation' }
    ]
  },
  5: {
    id: 5,
    name: 'Muh. Masri Sari, S.Pd., M.Pd.',
    title: 'Dosen Senior',
    expertise: 'Database Systems, Information Systems',
    image: pakMasri,
    email: 'muh.masri@pradita.ac.id',
    phone: '+62 816-7890-1234',
    office: 'Gedung Informatika Lt. 3, Ruang 308',
    education: [
      { degree: 'S3 Information Systems', institution: 'MIT, USA', year: '2014' },
      { degree: 'S2 Database Systems', institution: 'Carnegie Mellon University, USA', year: '2009' },
      { degree: 'S1 Ilmu Komputer', institution: 'Universitas Indonesia', year: '2005' }
    ],
    research: [
      'Distributed Database Systems',
      'NoSQL and NewSQL Databases',
      'Database Security',
      'Big Data Management'
    ],
    publications: [
      { title: 'Blockchain-Based Database Systems', year: '2024', journal: 'ACM Transactions on Database Systems' },
      { title: 'Query Optimization in Distributed Databases', year: '2023', journal: 'VLDB Journal' },
      { title: 'Security Mechanisms for Cloud Databases', year: '2022', journal: 'IEEE Transactions on Knowledge and Data Engineering' }
    ],
    courses: [
      { code: 'SI-201', name: 'Database Systems', semester: 'Genap 2024/2025' },
      { code: 'SI-401', name: 'Advanced Database', semester: 'Genap 2024/2025' },
      { code: 'SI-504', name: 'Distributed Systems', semester: 'Ganjil 2024/2025' }
    ],
    achievements: [
      'ACM Distinguished Scientist 2023',
      'Oracle Research Excellence Award 2022',
      'Best Database Paper - SIGMOD 2021',
      'IBM Faculty Award 2020'
    ],
    bio: 'Prof. Hadi Santoso adalah pakar database systems dengan pengalaman riset lebih dari 20 tahun. Beliau telah berkontribusi pada pengembangan berbagai teknologi database modern. Penelitiannya banyak dikutip dalam komunitas akademik dan industri. Beliau juga merupakan konsultan untuk berbagai perusahaan teknologi besar.',
    schedule: [
      { day: 'Senin', time: '10:00 - 12:00', activity: 'Research Discussion' },
      { day: 'Kamis', time: '13:00 - 15:00', activity: 'Office Hour' },
      { day: 'Jumat', time: '14:00 - 16:00', activity: 'Database Clinic' }
    ]
  },
  6: {
    id: 6,
    name: 'Rido Dwi Kurniawan S.E., M.Kom',
    title: 'Dosen',
    expertise: 'Machine Learning, Artificial Intelligence',
    image: pakRido,
    email: 'rido.dwi@pradita.ac.id',
    phone: '+62 817-8901-2345',
    office: 'Gedung Informatika Lt. 2, Ruang 208',
    education: [
      { degree: 'S3 Artificial Intelligence', institution: 'University of Oxford, UK', year: '2020' },
      { degree: 'S2 Machine Learning', institution: 'ETH Zurich, Switzerland', year: '2015' },
      { degree: 'S1 Matematika', institution: 'Institut Teknologi Bandung', year: '2011' }
    ],
    research: [
      'Computer Vision',
      'Reinforcement Learning',
      'Explainable AI',
      'AI for Social Good'
    ],
    publications: [
      { title: 'Attention Mechanisms in Vision Transformers', year: '2024', journal: 'NeurIPS' },
      { title: 'Multi-Agent Reinforcement Learning for Robotics', year: '2023', journal: 'ICML' },
      { title: 'Interpretable Machine Learning Models', year: '2022', journal: 'Journal of AI Research' }
    ],
    courses: [
      { code: 'SI-402', name: 'Machine Learning', semester: 'Genap 2024/2025' },
      { code: 'SI-505', name: 'Computer Vision', semester: 'Genap 2024/2025' },
      { code: 'SI-506', name: 'AI Ethics', semester: 'Ganjil 2024/2025' }
    ],
    achievements: [
      'Young Scientist Award 2023',
      'Meta AI Research Grant 2022',
      'Best AI Paper - AAAI 2021',
      'Rising Star in AI - IEEE 2020'
    ],
    bio: 'Dr. Budi Raharjo adalah peneliti muda berbakat di bidang AI dan machine learning. Beliau fokus pada pengembangan AI yang dapat dijelaskan (explainable AI) dan aplikasi AI untuk kebaikan sosial. Beliau aktif berkolaborasi dengan berbagai institusi penelitian internasional dan telah mempublikasikan paper di konferensi AI top-tier.',
    schedule: [
      { day: 'Selasa', time: '13:00 - 15:00', activity: 'ML Lab Session' },
      { day: 'Rabu', time: '09:00 - 11:00', activity: 'AI Research Group' },
      { day: 'Kamis', time: '10:00 - 12:00', activity: 'Office Hour' }
    ]
  }
};

export function LecturerDetailPage() {
  const { id } = useParams();
  const lecturerId = Number(id) as keyof typeof lecturersData;

  const lecturer = lecturersData[lecturerId] || lecturersData[1];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link
          to="/program-profile"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-[#751f44] transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          Kembali ke Profil Program
        </Link>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#751f44] to-[#9a2857] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="flex-shrink-0"
            >
              <img
                src={lecturer.image}
                alt={lecturer.name}
                className="w-48 h-48 rounded-2xl object-cover shadow-2xl border-4 border-white"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-1 text-center md:text-left"
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-2">{lecturer.name}</h1>
              <p className="text-xl text-white/90 mb-4">{lecturer.title}</p>
              <p className="text-lg text-white/80 mb-6">{lecturer.expertise}</p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <a
                  href={`mailto:${lecturer.email}`}
                  className="flex items-center gap-2 px-4 py-2 bg-white text-[#751f44] rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300"
                >
                  <Mail className="w-4 h-4" />
                  Email
                </a>
                <a
                  href={`tel:${lecturer.phone}`}
                  className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md text-white rounded-lg font-medium hover:bg-white/20 transition-colors duration-300"
                >
                  <Phone className="w-4 h-4" />
                  Telepon
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-extrabold text-gray-900 mb-4">Tentang</h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                {lecturer.bio}
              </p>
            </motion.div>

            {/* Courses */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-extrabold text-gray-900 mb-6 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-[#751f44]" />
                Mata Kuliah
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {lecturer.courses.map((course, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-xl hover:bg-[#751f44]/5 transition-colors duration-200">
                    <p className="font-bold text-gray-900">{course.name}</p>
                    <p className="text-sm text-gray-600 mt-1">{course.code}</p>
                    <p className="text-sm text-[#751f44] mt-2">{course.semester}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-lg p-6 sticky top-24"
            >
              <h3 className="text-xl font-extrabold text-gray-900 mb-4">Kontak</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#751f44] mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <a href={`mailto:${lecturer.email}`} className="text-sm text-gray-900 hover:text-[#751f44]">
                      {lecturer.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#751f44] mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500">Telepon</p>
                    <a href={`tel:${lecturer.phone}`} className="text-sm text-gray-900 hover:text-[#751f44]">
                      {lecturer.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#751f44] mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500">Ruang Kerja</p>
                    <p className="text-sm text-gray-900">{lecturer.office}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
