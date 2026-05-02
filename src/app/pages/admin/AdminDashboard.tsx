import { motion } from 'motion/react';
import { Info, BookOpen, Briefcase, Users, FileText, TrendingUp } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function AdminDashboard() {
  const { user } = useAuth();

  const stats = [
    {
      label: 'Total Info Posts',
      value: '24',
      icon: Info,
      color: 'from-blue-500 to-blue-600',
      change: '+3 this month'
    },
    {
      label: 'Active Courses',
      value: '18',
      icon: BookOpen,
      color: 'from-green-500 to-green-600',
      change: '5 per semester'
    },
    {
      label: 'Pending Portfolios',
      value: '12',
      icon: Briefcase,
      color: 'from-orange-500 to-orange-600',
      change: 'Need review'
    },
    {
      label: 'Total Students',
      value: '234',
      icon: Users,
      color: 'from-[#751f44] to-[#9a2857]',
      change: '+15 this semester'
    },
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'portfolio',
      title: 'New Portfolio Submission',
      description: 'Ahmad Rizki submitted E-Commerce Platform',
      time: '2 hours ago',
      status: 'pending'
    },
    {
      id: 2,
      type: 'info',
      title: 'Info Post Created',
      description: 'Seminar Nasional AI & Machine Learning',
      time: '5 hours ago',
      status: 'published'
    },
    {
      id: 3,
      type: 'course',
      title: 'Course Updated',
      description: 'Pemrograman Web - Added 3 new students',
      time: '1 day ago',
      status: 'completed'
    },
    {
      id: 4,
      type: 'portfolio',
      title: 'Portfolio Approved',
      description: 'Siti Nurhaliza - Learning Management System',
      time: '2 days ago',
      status: 'approved'
    },
  ];

  const quickActions = [
    { label: 'Add Info Post', icon: Info, color: 'bg-blue-600 hover:bg-blue-700', path: '/admin/info-management' },
    { label: 'Manage Courses', icon: BookOpen, color: 'bg-green-600 hover:bg-green-700', path: '/admin/course-management' },
    { label: 'Review Portfolios', icon: Briefcase, color: 'bg-orange-600 hover:bg-orange-700', path: '/admin/portfolio-review' },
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
        <p className="text-gray-600">Here's what's happening in the system today.</p>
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
        {/* Recent Activities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-2 bg-white rounded-2xl shadow-md p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-extrabold text-gray-900">Recent Activities</h2>
            <span className="text-sm text-[#751f44] font-medium cursor-pointer hover:underline">
              View All
            </span>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="p-4 border border-gray-200 rounded-xl hover:border-[#751f44] hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                        activity.type === 'portfolio'
                          ? 'bg-purple-100 text-purple-700'
                          : activity.type === 'info'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-green-100 text-green-700'
                      }`}>
                        {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}
                      </span>
                      <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                        activity.status === 'pending'
                          ? 'bg-orange-100 text-orange-700'
                          : activity.status === 'published'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-green-100 text-green-700'
                      }`}>
                        {activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-900">{activity.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white rounded-2xl shadow-md p-6"
        >
          <h2 className="text-xl font-extrabold text-gray-900 mb-6">Quick Actions</h2>
          <div className="space-y-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  className={`w-full flex items-center gap-3 p-4 text-white rounded-xl transition-colors duration-300 ${action.color}`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{action.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* System Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-gradient-to-br from-[#751f44] to-[#9a2857] rounded-2xl shadow-lg p-8 text-white"
      >
        <h2 className="text-2xl font-extrabold mb-6">System Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <FileText className="w-8 h-8 mb-3" />
            <h3 className="text-3xl font-extrabold mb-2">8</h3>
            <p className="text-white/80 text-sm">Lecturers</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <BookOpen className="w-8 h-8 mb-3" />
            <h3 className="text-3xl font-extrabold mb-2">18</h3>
            <p className="text-white/80 text-sm">Courses</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <Users className="w-8 h-8 mb-3" />
            <h3 className="text-3xl font-extrabold mb-2">234</h3>
            <p className="text-white/80 text-sm">Students</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
