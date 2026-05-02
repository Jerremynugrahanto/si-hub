import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import Masonry, { ResponsiveMasonry } from 'react-responsive-masonry';
import { ExternalLink, Github } from 'lucide-react';

const portfolioItems = [
  {
    id: 1,
    title: 'E-Commerce Mobile App',
    student: 'Ahmad Rizki',
    year: '2024',
    category: 'Project',
    type: 'UI/UX',
    image: 'https://images.unsplash.com/photo-1699495592088-f63b5d1b1e83?w=800',
    height: 'h-80',
  },
  {
    id: 2,
    title: 'Data Analytics Dashboard',
    student: 'Siti Nurhaliza',
    year: '2024',
    category: 'Thesis',
    type: 'Data',
    image: 'https://images.unsplash.com/photo-1640163561331-1b68a6474957?w=800',
    height: 'h-96',
  },
  {
    id: 3,
    title: 'Learning Management System',
    student: 'Budi Santoso',
    year: '2024',
    category: 'Project',
    type: 'Web',
    image: 'https://images.unsplash.com/photo-1625108867886-e41ad7562605?w=800',
    height: 'h-72',
  },
  {
    id: 4,
    title: 'UI/UX Competition Winner',
    student: 'Dewi Lestari',
    year: '2024',
    category: 'Competition',
    type: 'UI/UX',
    image: 'https://images.unsplash.com/photo-1565841327951-0c5ccc52cb26?w=800',
    height: 'h-80',
  },
  {
    id: 5,
    title: 'Machine Learning Research',
    student: 'Andi Wijaya',
    year: '2023',
    category: 'Journal',
    type: 'Data',
    image: 'https://images.unsplash.com/photo-1766297247924-6638d54e7c89?w=800',
    height: 'h-64',
  },
  {
    id: 6,
    title: 'Mobile Banking App',
    student: 'Rina Anggraini',
    year: '2024',
    category: 'Project',
    type: 'Mobile',
    image: 'https://images.unsplash.com/photo-1699495592088-f63b5d1b1e83?w=800',
    height: 'h-88',
  },
  {
    id: 7,
    title: 'Smart City IoT System',
    student: 'Hadi Santoso',
    year: '2023',
    category: 'Thesis',
    type: 'IoT',
    image: 'https://images.unsplash.com/photo-1640163561331-1b68a6474957?w=800',
    height: 'h-72',
  },
  {
    id: 8,
    title: 'Healthcare Portal',
    student: 'Sri Mulyani',
    year: '2024',
    category: 'Project',
    type: 'Web',
    image: 'https://images.unsplash.com/photo-1625108867886-e41ad7562605?w=800',
    height: 'h-80',
  },
];

const yearFilters = ['All', '2024', '2023', '2022'];
const categoryFilters = ['All', 'Competition', 'Thesis', 'Project', 'Journal'];

export function PortfolioPage() {
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPortfolio = portfolioItems.filter((item) => {
    const matchesYear = selectedYear === 'All' || item.year === selectedYear;
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesYear && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#751f44] to-[#9a2857] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Portfolio Mahasiswa</h1>
            <p className="text-xl text-white/90 max-w-2xl">
              Koleksi karya terbaik mahasiswa Sistem Informasi yang telah berprestasi dalam
              berbagai kompetisi, penelitian, dan project
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          {/* Year Filters */}
          <div className="mb-6">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Filter by Year</h3>
            <div className="flex flex-wrap gap-3">
              {yearFilters.map((year) => (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={`px-5 py-2.5 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                    selectedYear === year
                      ? 'bg-[#751f44] text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filters */}
          <div>
            <h3 className="text-sm font-bold text-gray-700 mb-3">Filter by Category</h3>
            <div className="flex flex-wrap gap-3">
              {categoryFilters.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2.5 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                    selectedCategory === category
                      ? 'bg-[#751f44] text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-6 text-sm text-gray-600">
            Menampilkan {filteredPortfolio.length} portfolio
          </div>
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 768: 2, 1024: 3 }}>
            <Masonry gutter="24px">
              {filteredPortfolio.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Link
                    to={`/portfolio/${item.id}`}
                    className="group block bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                  >
                    <div className={`relative ${item.height} overflow-hidden`}>
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                          <div className="flex gap-2 mb-3">
                            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium">
                              {item.category}
                            </span>
                            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium">
                              {item.type}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                          <p className="text-white/90 text-sm">{item.student} • {item.year}</p>
                        </div>
                      </div>
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1.5 bg-white/95 backdrop-blur-sm rounded-full text-xs font-bold text-gray-900">
                          {item.year}
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </Masonry>
          </ResponsiveMasonry>
        </motion.div>

        {/* Empty State */}
        {filteredPortfolio.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">📁</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Tidak ada portfolio ditemukan</h3>
            <p className="text-gray-600">Coba ubah filter untuk melihat portfolio lainnya</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
