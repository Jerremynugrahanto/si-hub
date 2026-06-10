import { motion } from 'motion/react';
import {
  Info,
  BookOpen,
  Briefcase,
  Users,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';

import { useAuth } from '../../contexts/AuthContext';

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

type StatItem = {
  label: string;
  value: string;
  icon: LucideIcon;
  color: string;
  change: string;
};

type ProjectStatistic = {
  year: string;
  jurnal: number;
  karyaIlmiah: number;
  website: number;
  lomba: number;
  seminar: number;
};

export function AdminDashboard() {
  const { user } = useAuth();

  const stats: StatItem[] = [
    {
      label: 'Total Info Posts',
      value: '24',
      icon: Info,
      color: 'from-blue-500 to-blue-600',
      change: '+3 this month',
    },
    {
      label: 'Active Courses',
      value: '18',
      icon: BookOpen,
      color: 'from-green-500 to-green-600',
      change: '5 per semester',
    },
    {
      label: 'Pending Portfolios',
      value: '12',
      icon: Briefcase,
      color: 'from-orange-500 to-orange-600',
      change: 'Need review',
    },
    {
      label: 'Total Students',
      value: '234',
      icon: Users,
      color: 'from-[#751f44] to-[#9a2857]',
      change: '+15 this semester',
    },
  ];

  const projectStatistics: ProjectStatistic[] = [
    {
      year: '2020',
      jurnal: 20,
      karyaIlmiah: 15,
      website: 8,
      lomba: 5,
      seminar: 10,
    },
    {
      year: '2021',
      jurnal: 25,
      karyaIlmiah: 18,
      website: 12,
      lomba: 7,
      seminar: 11,
    },
    {
      year: '2022',
      jurnal: 30,
      karyaIlmiah: 20,
      website: 18,
      lomba: 10,
      seminar: 15,
    },
    {
      year: '2023',
      jurnal: 34,
      karyaIlmiah: 24,
      website: 25,
      lomba: 14,
      seminar: 18,
    },
    {
      year: '2024',
      jurnal: 40,
      karyaIlmiah: 28,
      website: 35,
      lomba: 16,
      seminar: 20,
    },
    {
      year: '2025',
      jurnal: 45,
      karyaIlmiah: 32,
      website: 42,
      lomba: 20,
      seminar: 24,
    },
    {
      year: '2026',
      jurnal: 50,
      karyaIlmiah: 36,
      website: 48,
      lomba: 22,
      seminar: 28,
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
        <h1 className="mb-2 text-3xl font-extrabold text-gray-900">
          Welcome back, {user?.name ?? 'Admin'}!
        </h1>

        <p className="text-gray-600">
          Monitor student project statistics and academic activities.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div
              key={index}
              className="rounded-2xl bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color}`}
                >
                  <Icon className="h-6 w-6 text-white" />
                </div>

                <TrendingUp className="h-5 w-5 text-green-500" />
              </div>

              <h3 className="mb-1 text-3xl font-extrabold text-gray-900">
                {stat.value}
              </h3>

              <p className="mb-2 text-sm text-gray-600">{stat.label}</p>

              <p className="text-xs text-gray-500">{stat.change}</p>
            </div>
          );
        })}
      </motion.div>

      {/* Statistics Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="rounded-2xl bg-white p-6 shadow-md"
      >
        <div className="mb-6">
          <h2 className="text-2xl font-extrabold text-gray-900">
            Statistik Projek Mahasiswa 2020 - 2026
          </h2>

          <p className="mt-2 text-gray-600">
            Dominan projek mahasiswa dari tahun 2020 - 2026
          </p>
        </div>

        <div className="h-[450px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={projectStatistics}
              margin={{
                top: 20,
                right: 20,
                left: 10,
                bottom: 30,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                dataKey="year"
                tickMargin={10}
              />

              <YAxis />

              <Tooltip />

              <Legend />

              <Bar
                dataKey="jurnal"
                fill="#2563eb"
                radius={[6, 6, 0, 0]}
              />

              <Bar
                dataKey="karyaIlmiah"
                fill="#16a34a"
                radius={[6, 6, 0, 0]}
              />

              <Bar
                dataKey="website"
                fill="#7c3aed"
                radius={[6, 6, 0, 0]}
              />

              <Bar
                dataKey="lomba"
                fill="#ea580c"
                radius={[6, 6, 0, 0]}
              />

              <Bar
                dataKey="seminar"
                fill="#dc2626"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
}