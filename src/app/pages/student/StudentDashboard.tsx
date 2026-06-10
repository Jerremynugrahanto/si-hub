import { motion } from 'motion/react';
import { FolderOpen, Award, FileText, BookOpen, TrendingUp } from 'lucide-react';
import { Link } from 'react-router';
import { useAuth } from '../../contexts/AuthContext';

export function StudentDashboard() {
  const { user } = useAuth();

  const stats = [
    { label: 'Mata Kuliah', value: '5', icon: BookOpen, color: 'from-blue-500 to-blue-600', path: '/student/courses' },
    { label: 'Portfolio', value: '12', icon: FolderOpen, color: 'from-purple-500 to-purple-600', path: '/student/portfolio' },
    { label: 'Penghargaan', value: '5', icon: Award, color: 'from-yellow-500 to-orange-500', path: '/student/achievements' },
    { label: 'Karya Ilmiah', value: '1', icon: FileText, color: 'from-green-500 to-green-600', path: '/student/thesis' },
  ];

  const recentActivities = [
    { action: 'Added new project', item: 'E-Commerce Platform to Pemrograman Web', date: '2 hours ago', type: 'course' },
    { action: 'Updated portfolio', item: 'Mobile App Design', date: '1 day ago', type: 'portfolio' },
    { action: 'Added achievement', item: 'Hackathon Winner', date: '3 days ago', type: 'achievement' },
    { action: 'Updated thesis', item: 'Chapter 3', date: '5 days ago', type: 'thesis' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-[#751f44] to-[#9a2857] rounded-2xl p-8 text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-extrabold mb-2">Selamat datang, {user?.name}!</h1>
          <p className="text-white/90">unggah portfolio Anda dan kelola proyek akademik Anda</p> 
        </motion.div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Link to={stat.path} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-extrabold text-gray-900">{stat.value}</p>
              </motion.div>
            </Link>
          );
        })}
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-2xl shadow-md p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-extrabold text-gray-900">Recent Activities</h2>
          <TrendingUp className="w-6 h-6 text-[#751f44]" />
        </div>
        <div className="space-y-4">
          {recentActivities.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200"
            >
              <div className={`w-2 h-2 rounded-full mt-2 ${
                activity.type === 'course' ? 'bg-blue-500' :
                activity.type === 'portfolio' ? 'bg-purple-500' :
                activity.type === 'achievement' ? 'bg-yellow-500' :
                'bg-green-500'
              }`} />
              <div className="flex-1">
                <p className="text-gray-900 font-medium">{activity.action}</p>
                <p className="text-sm text-gray-600">{activity.item}</p>
              </div>
              <p className="text-xs text-gray-500">{activity.date}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
