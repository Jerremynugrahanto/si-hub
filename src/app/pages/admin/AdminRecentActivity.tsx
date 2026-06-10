import { motion } from 'motion/react';

const activities = [
  {
    id: 1,
    title: 'New Portfolio Submission',
    description: 'Ahmad Rizki submitted E-Commerce Platform',
    status: 'Pending',
    time: '2 hours ago',
    color: 'bg-orange-100 text-orange-700',
  },
  {
    id: 2,
    title: 'Seminar Information Added',
    description: 'National AI Seminar successfully published',
    status: 'Published',
    time: '5 hours ago',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    id: 3,
    title: 'Portfolio Approved',
    description: 'Learning Management System approved by admin',
    status: 'Approved',
    time: '1 day ago',
    color: 'bg-green-100 text-green-700',
  },
  {
    id: 4,
    title: 'Website Competition Registration',
    description: '5 students joined National Web Design Competition',
    status: 'Completed',
    time: '2 days ago',
    color: 'bg-purple-100 text-purple-700',
  },
];

export function RecentActivity() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-3xl font-extrabold text-gray-900">
          Recent Activities
        </h1>

        <p className="mt-2 text-gray-600">
          Monitor all recent academic and student portfolio activities.
        </p>
      </motion.div>

      {/* Activity List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="rounded-2xl bg-white p-6 shadow-md"
      >
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="rounded-xl border border-gray-200 p-5 transition-all duration-300 hover:border-[#751f44] hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-2">
                    <span
                      className={`rounded-lg px-3 py-1 text-xs font-semibold ${activity.color}`}
                    >
                      {activity.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900">
                    {activity.title}
                  </h3>

                  <p className="mt-1 text-sm text-gray-600">
                    {activity.description}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">
                    {activity.time}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}