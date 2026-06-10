import { motion } from 'motion/react';
import { Users, Home, Shield, Activity, TrendingUp } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function SuperAdminDashboard() {
  const { user } = useAuth();

  const stats = [
    {
      label: 'Total Pengguna',
      value: '250',
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      breakdown: '234 Mahasiswa, 8 Dosen, 4 Kaprodi, 4 Super Admin',
    },
    {
      label: 'Beranda Aktif',
      value: '6',
      icon: Home,
      color: 'from-green-500 to-green-600',
      breakdown: 'Semua beranda aktif dan menampilkan karya terbaru',
    },
    {
      label: 'Kesehatan Sistem',
      value: '99.9%',
      icon: Activity,
      color: 'from-purple-500 to-purple-600',
      breakdown: 'Sistem berjalan stabil tanpa gangguan',
    },
    {
      label: 'Aktivitas Pengguna Hari Ini',
      value: '42',
      icon: Shield,
      color: 'from-[#751f44] to-[#9a2857]',
      breakdown: '30 Mahasiswa, 8 Dosen, 4 Kaprodi aktif hari ini',
    },
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'pengguna',
      title: 'Pengguna Baru Ditambahkan',
      description: 'Ahmad Rizki (Mahasiswa) berhasil ditambahkan ke sistem',
      time: '1 jam yang lalu',
      user: 'Admin - Budi Santoso',
    },
    {
      id: 2,
      type: 'beranda',
      title: 'Beranda Diperbarui',
      description: 'Bagian karya unggulan diperbarui dengan 3 proyek baru',
      time: '3 jam yang lalu',
      user: 'Super Admin - Anda',
    },
    {
      id: 3,
      type: 'pengguna',
      title: 'Peran Pengguna Diubah',
      description: 'Siti Nurhaliza dipromosikan menjadi Kaprodi',
      time: '1 hari yang lalu',
      user: 'Super Admin - Soekarno Hatta',
    },
    {
      id: 4,
      type: 'sistem',
      title: 'Pencadangan Sistem Selesai',
      description: 'Pencadangan database berhasil dilakukan',
      time: '2 hari yang lalu',
      user: 'Sistem',
    },
  ];

  const systemOverview = [
    {
      label: 'Mahasiswa',
      value: 234,
      color: 'bg-blue-100 text-blue-700',
    },
    {
      label: 'Dosen',
      value: 8,
      color: 'bg-green-100 text-green-700',
    },
    {
      label: 'Kaprodi',
      value: 4,
      color: 'bg-purple-100 text-purple-700',
    },
    {
      label: 'Super Admin',
      value: 4,
      color: 'bg-[#751f44]/10 text-[#751f44]',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
          Selamat Datang, {user?.name}!
        </h1>

        <p className="text-gray-600">
          Dasbor pemantauan aktivitas dan statistik sistem untuk memastikan
          seluruh layanan berjalan optimal dan stabil.
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <TrendingUp className="w-5 h-5 text-green-500" />
              </div>

              <h3 className="text-3xl font-extrabold text-gray-900 mb-1">
                {stat.value}
              </h3>

              <p className="text-sm text-gray-600 mb-2">
                {stat.label}
              </p>

              <p className="text-xs text-gray-500">
                {stat.breakdown}
              </p>
            </div>
          );
        })}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Aktivitas Sistem */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-white rounded-2xl shadow-md p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-extrabold text-gray-900">
              Aktivitas Sistem Terbaru
            </h2>
          </div>

          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="p-4 border border-gray-200 rounded-xl hover:border-red-600 transition"
              >
                <span
                  className={`px-2 py-1 rounded-lg text-xs font-medium ${
                    activity.type === 'pengguna'
                      ? 'bg-blue-100 text-blue-700'
                      : activity.type === 'beranda'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-purple-100 text-purple-700'
                  }`}
                >
                  {activity.type}
                </span>

                <h3 className="font-bold text-gray-900 mt-2">
                  {activity.title}
                </h3>

                <p className="text-sm text-gray-600">
                  {activity.description}
                </p>

                <p className="text-xs text-gray-500 mt-2">
                  Oleh: {activity.user}
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  {activity.time}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Distribusi Pengguna */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-md p-6"
        >
          <h2 className="text-xl font-extrabold text-gray-900 mb-6">
            Distribusi Pengguna
          </h2>

          <div className="space-y-4">
            {systemOverview.map((item, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl ${item.color}`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-medium">
                    {item.label}
                  </span>

                  <span className="text-2xl font-extrabold">
                    {item.value}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}