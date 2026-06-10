import { useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, Calendar, Briefcase, MapPin, Clock, ExternalLink, Tag } from 'lucide-react';

const competitionsData = [
  {
    id: 1,
    title: 'Hackathon Nasional 2026',
    organizer: 'Bank Indonesia',
    deadline: '2026-05-15',
    category: 'Programming',
    location: 'Jakarta',
    prize: 'Rp 1,4 Miliar',
    description: 'Kompetisi pengembangan aplikasi berbasis AI untuk solusi smart city',
    link: 'https://www.pidi.id/'
  },
  {
    id: 2,
    title: 'Lomba Desain UI/UX 2025',
    organizer: ' Dies Natalis HMIF UNMA',
    deadline: '2026-05-20',
    category: 'Design',
    location: 'Online',
    prize: 'Rp 25.000.000',
    description: 'Lomba desain interface aplikasi mobile untuk pendidikan',
    link: 'https://www.infolombait.com/2025/02/uiux-design-competition-2025.html'
  },
  {
    id: 3,
    title: 'Data Science Competition',
    organizer: 'Tokopedia',
    deadline: '2026-06-01',
    category: 'Data Science',
    location: 'Online',
    prize: 'Rp 75.000.000',
    description: 'Analisis data untuk prediksi tren e-commerce',
    link: '#'
  },
  {
    id: 4,
    title: 'Cyber Security CTF',
    organizer: 'BSSN',
    deadline: '2026-05-25',
    category: 'Security',
    location: 'Bandung',
    prize: 'Rp 40.000.000',
    description: 'Capture The Flag competition untuk keamanan siber',
    link: '#'
  }
];

const seminarsData = [
  {
    id: 1,
    title: 'AI & Machine Learning Workshop',
    speaker: 'Dr. Budi Santoso',
    date: '2026-05-10',
    time: '09:00 - 16:00 WIB',
    category: 'Technology',
    location: 'Auditorium Kampus',
    description: 'Workshop hands-on tentang implementasi machine learning dengan Python',
    quota: '100 peserta',
    link: '#'
  },
  {
    id: 2,
    title: 'Cloud Computing Seminar',
    speaker: 'AWS Indonesia Team',
    date: '2026-05-18',
    time: '13:00 - 17:00 WIB',
    category: 'Technology',
    location: 'Online (Zoom)',
    description: 'Pengenalan AWS cloud services dan best practices',
    quota: '200 peserta',
    link: '#'
  },
  {
    id: 3,
    title: 'Startup & Entrepreneurship Talk',
    speaker: 'CEO Gojek',
    date: '2026-05-22',
    time: '14:00 - 16:00 WIB',
    category: 'Business',
    location: 'Auditorium Kampus',
    description: 'Sharing session tentang membangun startup teknologi',
    quota: '150 peserta',
    link: '#'
  },
  {
    id: 4,
    title: 'Blockchain & Web3 Technology',
    speaker: 'Blockchain Indonesia',
    date: '2026-06-05',
    time: '10:00 - 15:00 WIB',
    category: 'Technology',
    location: 'Lab Komputer 1',
    description: 'Workshop pengembangan smart contract dan DApps',
    quota: '50 peserta',
    link: '#'
  }
];

const jobsData = [
  {
    id: 1,
    title: 'Software Engineer Intern',
    company: 'Tokopedia',
    type: 'Internship',
    location: 'Jakarta',
    salary: 'Rp 5.000.000/bulan',
    deadline: '2026-05-12',
    category: 'Development',
    description: 'Bergabung dengan tim engineering untuk mengembangkan fitur baru e-commerce platform',
    requirements: 'Mahasiswa semester 6+, menguasai React/Node.js',
    link: '#'
  },
  {
    id: 2,
    title: 'Data Analyst Intern',
    company: 'Bukalapak',
    type: 'Internship',
    location: 'Jakarta',
    salary: 'Rp 4.500.000/bulan',
    deadline: '2026-05-20',
    category: 'Data',
    description: 'Analisis data transaksi dan user behavior untuk business intelligence',
    requirements: 'Menguasai SQL, Python, dan data visualization',
    link: '#'
  },
  {
    id: 3,
    title: 'UI/UX Designer',
    company: 'Traveloka',
    type: 'Full-time',
    location: 'Jakarta',
    salary: 'Rp 8.000.000 - 12.000.000',
    deadline: '2026-06-01',
    category: 'Design',
    description: 'Mendesain user interface dan experience untuk aplikasi travel',
    requirements: 'Fresh graduate welcome, portfolio wajib',
    link: '#'
  },
  {
    id: 4,
    title: 'Backend Developer',
    company: 'Shopee',
    type: 'Full-time',
    location: 'Jakarta',
    salary: 'Rp 10.000.000 - 15.000.000',
    deadline: '2026-05-28',
    category: 'Development',
    description: 'Develop dan maintain microservices architecture',
    requirements: 'Min. 1 tahun pengalaman, menguasai Go/Java',
    link: '#'
  },
  {
    id: 5,
    title: 'Mobile Developer Intern',
    company: 'Gojek',
    type: 'Internship',
    location: 'Jakarta',
    salary: 'Rp 6.000.000/bulan',
    deadline: '2026-05-15',
    category: 'Development',
    description: 'Pengembangan fitur mobile app iOS/Android',
    requirements: 'Mahasiswa aktif, menguasai React Native atau Flutter',
    link: '#'
  }
];

export function InfoPage() {
  const [activeTab, setActiveTab] = useState<'competitions' | 'seminars' | 'jobs'>('competitions');

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Programming: 'bg-blue-100 text-blue-700',
      Design: 'bg-purple-100 text-purple-700',
      'Data Science': 'bg-green-100 text-green-700',
      Security: 'bg-red-100 text-[#751f44]',
      Technology: 'bg-indigo-100 text-indigo-700',
      Business: 'bg-orange-100 text-orange-700',
      Development: 'bg-cyan-100 text-cyan-700',
      Data: 'bg-teal-100 text-teal-700'
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#751f44] to-[#9a2857] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Info SI</h1>
            <p className="text-xl text-white/90 max-w-2xl">
              Informasi terkini tentang perlombaan, seminar, dan lowongan kerja untuk mahasiswa Sistem Informasi
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-8">
          <div className="flex gap-2 p-6 border-b border-gray-200 flex-wrap">
            <button
              onClick={() => setActiveTab('competitions')}
              className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'competitions'
                  ? 'bg-[#751f44] text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Trophy className="w-5 h-5" />
              Perlombaan
            </button>
            <button
              onClick={() => setActiveTab('seminars')}
              className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'seminars'
                  ? 'bg-[#751f44] text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Calendar className="w-5 h-5" />
              Seminar & Workshop
            </button>
            <button
              onClick={() => setActiveTab('jobs')}
              className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'jobs'
                  ? 'bg-[#751f44] text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Briefcase className="w-5 h-5" />
              Lowongan Kerja
            </button>
          </div>
        </div>

        {/* Competitions Tab */}
        {activeTab === 'competitions' && (
          <div className="grid md:grid-cols-2 gap-6">
            {competitionsData.map((competition, index) => (
              <motion.div
                key={competition.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-extrabold text-xl text-gray-900 mb-2">{competition.title}</h3>
                    <p className="text-gray-600 mb-3">{competition.organizer}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${getCategoryColor(competition.category)}`}>
                    {competition.category}
                  </span>
                </div>

                <p className="text-gray-700 mb-4">{competition.description}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-[#751f44]" />
                    <span>{competition.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4 text-[#751f44]" />
                    <span>Deadline: {competition.deadline}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#751f44]">
                    <Trophy className="w-4 h-4" />
                    <span>Total Hadiah: {competition.prize}</span>
                  </div>
                </div>

                <a
                  href={competition.link}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-all duration-300"
                >
                  Daftar Sekarang
                  <ExternalLink className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </div>
        )}

        {/* Seminars Tab */}
        {activeTab === 'seminars' && (
          <div className="grid md:grid-cols-2 gap-6">
            {seminarsData.map((seminar, index) => (
              <motion.div
                key={seminar.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-extrabold text-xl text-gray-900 mb-2">{seminar.title}</h3>
                    <p className="text-gray-600 mb-3">Pembicara: {seminar.speaker}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${getCategoryColor(seminar.category)}`}>
                    {seminar.category}
                  </span>
                </div>

                <p className="text-gray-700 mb-4">{seminar.description}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4 text-[#751f44]" />
                    <span>{seminar.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4 text-[#751f44]" />
                    <span>{seminar.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-[#751f44]" />
                    <span>{seminar.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-bold text-green-600">
                    <Tag className="w-4 h-4" />
                    <span>Kuota: {seminar.quota}</span>
                  </div>
                </div>

                <a
                  href={seminar.link}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-all duration-300"
                >
                  Daftar Seminar
                  <ExternalLink className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </div>
        )}

        {/* Jobs Tab */}
        {activeTab === 'jobs' && (
          <div className="grid md:grid-cols-2 gap-6">
            {jobsData.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-extrabold text-xl text-gray-900 mb-2">{job.title}</h3>
                    <p className="text-gray-600 mb-3">{job.company}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getCategoryColor(job.category)}`}>
                      {job.category}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      job.type === 'Internship' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {job.type}
                    </span>
                  </div>
                </div>

                <p className="text-gray-700 mb-3">{job.description}</p>

                <div className="bg-gray-50 rounded-xl p-3 mb-4">
                  <p className="text-sm text-gray-700"><span className="font-bold">Requirements:</span> {job.requirements}</p>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-[#751f44]" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-bold text-green-600">
                    <Briefcase className="w-4 h-4" />
                    <span>{job.salary}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4 text-[#751f44]" />
                    <span>Apply before: {job.deadline}</span>
                  </div>
                </div>

                <a
                  href={job.link}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-all duration-300 w-full justify-center"
                >
                  Lamar Sekarang
                  <ExternalLink className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
