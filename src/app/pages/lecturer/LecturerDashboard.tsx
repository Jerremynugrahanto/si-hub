import { motion } from 'motion/react';
import { BookOpen, Users, FileText, Clock, TrendingUp, CheckCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function LecturerDashboard() {
  const { user } = useAuth();

  const stats = [
    {
      label: 'Courses Taught',
      value: '4',
      icon: BookOpen,
      color: 'from-blue-500 to-blue-600',
      change: '+1 this semester'
    },
    {
      label: 'Total Students',
      value: '156',
      icon: Users,
      color: 'from-green-500 to-green-600',
      change: '+12 from last semester'
    },
    {
      label: 'Pending Reviews',
      value: '8',
      icon: Clock,
      color: 'from-orange-500 to-orange-600',
      change: '3 thesis, 5 projects'
    },
    {
      label: 'Thesis Supervised',
      value: '6',
      icon: FileText,
      color: 'from-[#751f44] to-[#9a2857]',
      change: '2 completed this year'
    },
  ];

  const recentSubmissions = [
    {
      id: 1,
      student: 'Ahmad Rizki',
      nim: '2021001',
      type: 'Project',
      course: 'Pemrograman Web',
      title: 'E-Commerce Website with React',
      submittedAt: '2 hours ago',
      status: 'pending'
    },
    {
      id: 2,
      student: 'Siti Nurhaliza',
      nim: '2021015',
      type: 'Thesis',
      course: '-',
      title: 'Machine Learning for Sentiment Analysis',
      submittedAt: '5 hours ago',
      status: 'pending'
    },
    {
      id: 3,
      student: 'Budi Santoso',
      nim: '2021023',
      type: 'Project',
      course: 'Basis Data',
      title: 'Hospital Management System Database',
      submittedAt: '1 day ago',
      status: 'reviewed'
    },
    {
      id: 4,
      student: 'Dewi Lestari',
      nim: '2021008',
      type: 'Project',
      course: 'Sistem Informasi',
      title: 'Inventory Management System',
      submittedAt: '2 days ago',
      status: 'reviewed'
    },
  ];

  const upcomingClasses = [
    {
      id: 1,
      course: 'Pemrograman Web',
      code: 'SI-301',
      time: 'Today, 10:00 - 12:00',
      room: 'Lab Komputer 1',
      topic: 'React Hooks & State Management'
    },
    {
      id: 2,
      course: 'Basis Data',
      code: 'SI-205',
      time: 'Tomorrow, 13:00 - 15:00',
      room: 'Ruang 203',
      topic: 'Advanced SQL Queries'
    },
    {
      id: 3,
      course: 'Sistem Informasi',
      code: 'SI-102',
      time: 'Friday, 08:00 - 10:00',
      room: 'Ruang 105',
      topic: 'System Analysis & Design'
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600">Here's what's happening with your courses today.</p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-500" />
              </div>
              <h3 className="text-3xl font-extrabold text-gray-900 mb-1">{stat.value}</h3>
              <p className="text-sm text-gray-600 mb-2">{stat.label}</p>
              <p className="text-xs text-gray-500">{stat.change}</p>
            </div>
          );
        })}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Submissions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-2 bg-white rounded-2xl shadow-md p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-extrabold text-gray-900">Recent Submissions</h2>
            <span className="text-sm text-[#751f44] font-medium cursor-pointer hover:underline">
              View All
            </span>
          </div>
          <div className="space-y-4">
            {recentSubmissions.map((submission) => (
              <div
                key={submission.id}
                className="p-4 border border-gray-200 rounded-xl hover:border-[#751f44] hover:shadow-md transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                        submission.type === 'Thesis'
                          ? 'bg-purple-100 text-purple-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {submission.type}
                      </span>
                      <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                        submission.status === 'pending'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-green-100 text-green-700'
                      }`}>
                        {submission.status === 'pending' ? 'Pending Review' : 'Reviewed'}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-900">{submission.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {submission.student} • {submission.nim}
                    </p>
                    {submission.course !== '-' && (
                      <p className="text-xs text-gray-500 mt-1">{submission.course}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">{submission.submittedAt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Upcoming Classes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white rounded-2xl shadow-md p-6"
        >
          <h2 className="text-xl font-extrabold text-gray-900 mb-6">Upcoming Classes</h2>
          <div className="space-y-4">
            {upcomingClasses.map((class_) => (
              <div
                key={class_.id}
                className="p-4 bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-[#751f44] rounded-full"></div>
                  <span className="text-xs font-medium text-gray-500">{class_.code}</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{class_.course}</h3>
                <p className="text-sm text-gray-600 mb-2">{class_.topic}</p>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  <span>{class_.time}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                  <span>{class_.room}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-gradient-to-br from-[#751f44] to-[#9a2857] rounded-2xl shadow-lg p-8 text-white"
      >
        <h2 className="text-2xl font-extrabold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl p-4 text-left transition-all duration-300 border border-white/20">
            <BookOpen className="w-8 h-8 mb-3" />
            <h3 className="font-bold mb-1">Manage Courses</h3>
            <p className="text-sm text-white/80">View and update course materials</p>
          </button>
          <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl p-4 text-left transition-all duration-300 border border-white/20">
            <FileText className="w-8 h-8 mb-3" />
            <h3 className="font-bold mb-1">Review Thesis</h3>
            <p className="text-sm text-white/80">Check pending thesis submissions</p>
          </button>
          <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl p-4 text-left transition-all duration-300 border border-white/20">
            <CheckCircle className="w-8 h-8 mb-3" />
            <h3 className="font-bold mb-1">Grade Projects</h3>
            <p className="text-sm text-white/80">Review and grade student projects</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
