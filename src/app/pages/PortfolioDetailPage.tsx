import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink, Github, Calendar, User, Award } from 'lucide-react';

const portfolioData = {
  1: {
    title: 'E-Commerce Mobile App',
    student: 'Ahmad Rizki',
    year: '2024',
    category: 'Project',
    type: 'UI/UX Design',
    description: 'Aplikasi mobile e-commerce modern dengan fokus pada user experience dan visual design yang menarik. Fitur utama meliputi product browsing, shopping cart, wishlist, payment integration, dan order tracking. Design menggunakan prinsip Material Design dengan custom brand identity.',
    tools: ['Figma', 'React Native', 'Node.js', 'MongoDB', 'Stripe'],
    images: [
      'https://images.unsplash.com/photo-1699495592088-f63b5d1b1e83?w=1000',
      'https://images.unsplash.com/photo-1640163561331-1b68a6474957?w=1000',
      'https://images.unsplash.com/photo-1625108867886-e41ad7562605?w=1000',
    ],
    achievements: ['1st Place UI/UX Competition 2024', 'Best Mobile Design Award'],
    liveDemo: '#',
    github: '#',
  },
};

export function PortfolioDetailPage() {
  const { id } = useParams();
  const portfolio = portfolioData[id as unknown as keyof typeof portfolioData] || portfolioData[1];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-[#751f44] transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          Kembali ke Portfolio
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left: Images */}
          <div className="lg:col-span-3 space-y-6">
            {portfolio.images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src={image}
                  alt={`${portfolio.title} preview ${index + 1}`}
                  className="w-full h-auto"
                />
              </motion.div>
            ))}
          </div>

          {/* Right: Details */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 bg-white rounded-2xl shadow-xl p-8">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex gap-2 mb-4">
                  <span className="px-3 py-1 bg-[#751f44]/10 text-[#751f44] rounded-full text-xs font-bold">
                    {portfolio.category}
                  </span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">
                    {portfolio.type}
                  </span>
                </div>

                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                  {portfolio.title}
                </h1>

                <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex items-center gap-3 text-gray-700">
                    <User className="w-5 h-5 text-gray-400" />
                    <span>{portfolio.student}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <span>{portfolio.year}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-3">Deskripsi</h2>
                  <p className="text-gray-700 leading-relaxed">
                    {portfolio.description}
                  </p>
                </div>

                <div className="mb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-3">Tools & Technologies</h2>
                  <div className="flex flex-wrap gap-2">
                    {portfolio.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-4 py-2 bg-gray-100 text-gray-800 rounded-lg text-sm font-medium"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {portfolio.achievements.length > 0 && (
                  <div className="mb-8">
                    <h2 className="text-lg font-bold text-gray-900 mb-3">Achievements</h2>
                    <div className="space-y-2">
                      {portfolio.achievements.map((achievement, index) => (
                        <div key={index} className="flex items-start gap-2 text-gray-700">
                          <Award className="w-5 h-5 text-[#751f44] flex-shrink-0 mt-0.5" />
                          <span>{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-3">
                  <a
                    href={portfolio.liveDemo}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-all duration-300 hover:shadow-lg"
                  >
                    <ExternalLink className="w-5 h-5" />
                    Live Demo
                  </a>
                  <a
                    href={portfolio.github}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all duration-300 hover:shadow-lg"
                  >
                    <Github className="w-5 h-5" />
                    View on GitHub
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
