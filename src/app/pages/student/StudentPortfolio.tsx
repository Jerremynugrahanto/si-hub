import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, X, FolderOpen, ExternalLink, Github } from 'lucide-react';
import { toast } from 'sonner';

interface Portfolio {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  demoUrl?: string;
  githubUrl?: string;
  createdAt: string;
}

export function StudentPortfolio() {
  const [showForm, setShowForm] = useState(false);
  const [portfolios, setPortfolios] = useState<Portfolio[]>([
    {
      id: '1',
      title: 'Mobile Banking App UI',
      category: 'UI/UX Design',
      description: 'Modern banking app interface with clean design',
      technologies: ['Figma', 'Adobe XD'],
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600',
      demoUrl: '#',
      createdAt: '2024-04-15'
    }
  ]);

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    technologies: '',
    image: '',
    demoUrl: '',
    githubUrl: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newPortfolio: Portfolio = {
      id: Date.now().toString(),
      ...formData,
      technologies: formData.technologies.split(',').map(t => t.trim()),
      createdAt: new Date().toISOString().split('T')[0]
    };

    setPortfolios([newPortfolio, ...portfolios]);
    setFormData({ title: '', category: '', description: '', technologies: '', image: '', demoUrl: '', githubUrl: '' });
    setShowForm(false);
    toast.success('Portfolio berhasil ditambahkan!');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Portfolio</h1>
          <p className="text-gray-600 mt-1">Showcase your best work and projects</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-colors duration-300"
        >
          {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showForm ? 'Cancel' : 'Add Portfolio'}
        </button>
      </div>

      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Add New Portfolio</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                  placeholder="UI/UX Design, Web Development, etc"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Technologies *</label>
                <input
                  type="text"
                  value={formData.technologies}
                  onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                  placeholder="React, Node.js, etc"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Image URL *</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Demo URL</label>
                <input
                  type="url"
                  value={formData.demoUrl}
                  onChange={(e) => setFormData({ ...formData, demoUrl: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">GitHub URL</label>
                <input
                  type="url"
                  value={formData.githubUrl}
                  onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-colors duration-300"
            >
              Save Portfolio
            </button>
          </form>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {portfolios.map((portfolio, index) => (
          <motion.div
            key={portfolio.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            <img src={portfolio.image} alt={portfolio.title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <span className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-xs font-bold">
                {portfolio.category}
              </span>
              <h3 className="text-xl font-extrabold text-gray-900 mt-3 mb-2">{portfolio.title}</h3>
              <p className="text-gray-700 text-sm mb-4">{portfolio.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {portfolio.technologies.map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                {portfolio.demoUrl && (
                  <a href={portfolio.demoUrl} className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#751f44] text-white rounded-lg hover:bg-[#5a1734] transition-colors duration-300">
                    <ExternalLink className="w-4 h-4" />
                    Demo
                  </a>
                )}
                {portfolio.githubUrl && (
                  <a href={portfolio.githubUrl} className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors duration-300">
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
