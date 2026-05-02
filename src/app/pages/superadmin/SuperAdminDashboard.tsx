import { motion } from 'motion/react';
import { Users, Home, Shield, Activity, TrendingUp } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function SuperAdminDashboard() {
  const { user } = useAuth();

  const stats = [
    {
      label: 'Total Users',
      value: '250',
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      breakdown: '234 Students, 8 Lecturers, 4 Admins, 4 Super Admins'
    },
    {
      label: 'Homepage Sections',
      value: '6',
      icon: Home,
      color: 'from-green-500 to-green-600',
      breakdown: 'All sections active'
    },
    {
      label: 'System Health',
      value: '99.9%',
      icon: Activity,
      color: 'from-purple-500 to-purple-600',
      breakdown: 'Uptime this month'
    },
    {
      label: 'Active Sessions',
      value: '42',
      icon: Shield,
      color: 'from-[#751f44] to-[#9a2857]',
      breakdown: 'Currently logged in'
    },
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'user',
      title: 'New User Created',
      description: 'Ahmad Rizki (Student) added to system',
      time: '1 hour ago',
      user: 'Admin - Budi Santoso'
    },
    {
      id: 2,
      type: 'homepage',
      title: 'Homepage Updated',
      description: 'Featured works section updated with 3 new projects',
      time: '3 hours ago',
      user: 'Super Admin - You'
    },
    {
      id: 3,
      type: 'user',
      title: 'User Role Changed',
      description: 'Siti Nurhaliza promoted to Admin',
      time: '1 day ago',
      user: 'Super Admin - Soekarno Hatta'
    },
    {
      id: 4,
      type: 'system',
      title: 'System Backup Completed',
      description: 'Database backup completed successfully',
      time: '2 days ago',
      user: 'System'
    },
  ];

  const systemOverview = [
    { label: 'Students', value: 234, color: 'bg-blue-100 text-blue-700' },
    { label: 'Lecturers', value: 8, color: 'bg-green-100 text-green-700' },
    { label: 'Admins', value: 4, color: 'bg-purple-100 text-purple-700' },
    { label: 'Super Admins', value: 4, color: 'bg-[#751f44]/10 text-[#751f44]' },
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
        <p className="text-gray-600">System overview and management dashboard</p>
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
              <p className="text-xs text-gray-500">{stat.breakdown}</p>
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
            <h2 className="text-xl font-extrabold text-gray-900">Recent System Activities</h2>
            <span className="text-sm text-[#751f44] font-medium cursor-pointer hover:underline">
              View All
            </span>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="p-4 border border-gray-200 rounded-xl hover:border-red-600 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                        activity.type === 'user'
                          ? 'bg-blue-100 text-blue-700'
                          : activity.type === 'homepage'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-purple-100 text-purple-700'
                      }`}>
                        {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-900">{activity.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                    <p className="text-xs text-gray-500 mt-2">By: {activity.user}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* System Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white rounded-2xl shadow-md p-6"
        >
          <h2 className="text-xl font-extrabold text-gray-900 mb-6">User Distribution</h2>
          <div className="space-y-4">
            {systemOverview.map((item, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl ${item.color}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{item.label}</span>
                  <span className="text-2xl font-extrabold">{item.value}</span>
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl p-4 text-left transition-all duration-300 border border-white/20">
            <Users className="w-8 h-8 mb-3" />
            <h3 className="font-bold mb-1">Manage Users</h3>
            <p className="text-sm text-white/80">Add, edit, or remove system users</p>
          </button>
          <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl p-4 text-left transition-all duration-300 border border-white/20">
            <Home className="w-8 h-8 mb-3" />
            <h3 className="font-bold mb-1">Update Homepage</h3>
            <p className="text-sm text-white/80">Manage homepage content and sections</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
