import { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, User, CheckCircle, XCircle, ExternalLink, Github, Calendar } from 'lucide-react';
import { toast } from 'sonner';

interface Portfolio {
  id: string;
  title: string;
  student: string;
  nim: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  demoUrl?: string;
  githubUrl?: string;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

export function AdminPortfolioReview() {
  const [selectedStatus, setSelectedStatus] = useState<string>('pending');

  const [portfolios, setPortfolios] = useState<Portfolio[]>([
    {
      id: '1',
      title: 'E-Commerce Platform',
      student: 'Ahmad Rizki',
      nim: '2021001',
      category: 'Web Development',
      description: 'Full-stack e-commerce platform with payment integration using Midtrans API, real-time inventory management, and admin dashboard.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
      image: 'https://images.unsplash.com/photo-1699495592088-f63b5d1b1e83?w=600',
      demoUrl: 'https://ecommerce-demo.com',
      githubUrl: 'https://github.com/ahmadrizki/ecommerce',
      submittedAt: '2026-05-01',
      status: 'pending'
    },
    {
      id: '2',
      title: 'Learning Management System',
      student: 'Siti Nurhaliza',
      nim: '2021015',
      category: 'Web Development',
      description: 'Comprehensive LMS for managing online courses, assignments, quizzes, and student progress tracking.',
      technologies: ['Vue.js', 'Laravel', 'MySQL', 'Bootstrap'],
      image: 'https://images.unsplash.com/photo-1625108867886-e41ad7562605?w=600',
      demoUrl: 'https://lms-demo.com',
      submittedAt: '2026-04-28',
      status: 'pending'
    },
    {
      id: '3',
      title: 'Mobile Health Tracker',
      student: 'Dewi Lestari',
      nim: '2021008',
      category: 'Mobile App',
      description: 'Health and fitness tracking application with calorie counter, workout plans, and progress visualization.',
      technologies: ['React Native', 'Firebase', 'Redux'],
      image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600',
      githubUrl: 'https://github.com/dewi/health-tracker',
      submittedAt: '2026-04-25',
      status: 'approved'
    },
    {
      id: '4',
      title: 'Blog Platform',
      student: 'Budi Santoso',
      nim: '2021023',
      category: 'Web Development',
      description: 'Modern blog platform with markdown editor and SEO optimization.',
      technologies: ['Next.js', 'Prisma', 'PostgreSQL'],
      image: 'https://images.unsplash.com/photo-1565841327951-0c5ccc52cb26?w=600',
      submittedAt: '2026-04-20',
      status: 'rejected'
    },
  ]);

  const handleApprove = (id: string) => {
    setPortfolios(portfolios.map(p =>
      p.id === id ? { ...p, status: 'approved' as const } : p
    ));
    toast.success('Portfolio approved successfully!');
  };

  const handleReject = (id: string) => {
    setPortfolios(portfolios.map(p =>
      p.id === id ? { ...p, status: 'rejected' as const } : p
    ));
    toast.success('Portfolio rejected!');
  };

  const filteredPortfolios = portfolios.filter(p => p.status === selectedStatus);

  const stats = [
    {
      label: 'Pending Review',
      value: portfolios.filter(p => p.status === 'pending').length,
      color: 'bg-orange-100 text-orange-700'
    },
    {
      label: 'Approved',
      value: portfolios.filter(p => p.status === 'approved').length,
      color: 'bg-green-100 text-green-700'
    },
    {
      label: 'Rejected',
      value: portfolios.filter(p => p.status === 'rejected').length,
      color: 'bg-red-100 text-red-700'
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900">Portfolio Review</h1>
        <p className="text-gray-600 mt-1">Review and approve student portfolio submissions</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`p-6 rounded-2xl shadow-md ${stat.color}`}
          >
            <div className="text-3xl font-extrabold mb-1">{stat.value}</div>
            <div className="text-sm font-medium">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setSelectedStatus('pending')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
            selectedStatus === 'pending'
              ? 'bg-orange-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Pending ({portfolios.filter(p => p.status === 'pending').length})
        </button>
        <button
          onClick={() => setSelectedStatus('approved')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
            selectedStatus === 'approved'
              ? 'bg-green-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Approved ({portfolios.filter(p => p.status === 'approved').length})
        </button>
        <button
          onClick={() => setSelectedStatus('rejected')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
            selectedStatus === 'rejected'
              ? 'bg-red-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Rejected ({portfolios.filter(p => p.status === 'rejected').length})
        </button>
      </div>

      {/* Portfolios List */}
      <div className="grid grid-cols-1 gap-6">
        {filteredPortfolios.map((portfolio, index) => (
          <motion.div
            key={portfolio.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <div className="grid md:grid-cols-3 gap-6 p-6">
              {/* Image */}
              <div className="md:col-span-1">
                <img
                  src={portfolio.image}
                  alt={portfolio.title}
                  className="w-full h-48 object-cover rounded-xl"
                />
              </div>

              {/* Content */}
              <div className="md:col-span-2 space-y-4">
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-xl font-extrabold text-gray-900">{portfolio.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <User className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-600">{portfolio.student} • {portfolio.nim}</span>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-lg text-xs font-medium ${
                      portfolio.status === 'pending'
                        ? 'bg-orange-100 text-orange-700'
                        : portfolio.status === 'approved'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {portfolio.status.charAt(0).toUpperCase() + portfolio.status.slice(1)}
                    </span>
                  </div>
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-medium mb-3">
                    {portfolio.category}
                  </span>
                  <p className="text-gray-700 text-sm">{portfolio.description}</p>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {portfolio.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Date and Links */}
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>Submitted: {new Date(portfolio.submittedAt).toLocaleDateString('id-ID')}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-2">
                  {portfolio.demoUrl && (
                    <a
                      href={portfolio.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors duration-200"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="text-sm font-medium">View Demo</span>
                    </a>
                  )}
                  {portfolio.githubUrl && (
                    <a
                      href={portfolio.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-xl hover:bg-gray-900 transition-colors duration-200"
                    >
                      <Github className="w-4 h-4" />
                      <span className="text-sm font-medium">GitHub</span>
                    </a>
                  )}
                  {portfolio.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleApprove(portfolio.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors duration-200"
                      >
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">Approve</span>
                      </button>
                      <button
                        onClick={() => handleReject(portfolio.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors duration-200"
                      >
                        <XCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">Reject</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredPortfolios.length === 0 && (
        <div className="bg-white rounded-2xl shadow-md p-12 text-center">
          <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">No portfolios found</h3>
          <p className="text-gray-600">
            {selectedStatus === 'pending' && 'No pending portfolios to review'}
            {selectedStatus === 'approved' && 'No approved portfolios yet'}
            {selectedStatus === 'rejected' && 'No rejected portfolios'}
          </p>
        </div>
      )}
    </div>
  );
}
