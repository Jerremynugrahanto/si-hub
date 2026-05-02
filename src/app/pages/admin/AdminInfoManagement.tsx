import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X, Edit, Trash2, Trophy, Users, Briefcase, Calendar } from 'lucide-react';
import { toast } from 'sonner';

interface InfoPost {
  id: string;
  title: string;
  category: 'competition' | 'seminar' | 'job';
  date: string;
  organizer: string;
  description: string;
  link?: string;
  deadline?: string;
}

export function AdminInfoManagement() {
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState<InfoPost | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const [posts, setPosts] = useState<InfoPost[]>([
    {
      id: '1',
      title: 'Kompetisi Hackathon Nasional 2026',
      category: 'competition',
      date: '2026-06-15',
      organizer: 'Kementerian Pendidikan',
      description: 'Kompetisi pengembangan aplikasi inovatif untuk mahasiswa tingkat nasional',
      link: 'https://hackathon2026.id',
      deadline: '2026-05-30'
    },
    {
      id: '2',
      title: 'Seminar Nasional AI & Machine Learning',
      category: 'seminar',
      date: '2026-05-20',
      organizer: 'IEEE Indonesia',
      description: 'Seminar tentang perkembangan terkini AI dan Machine Learning di Indonesia',
      link: 'https://ieee-ai-seminar.com'
    },
    {
      id: '3',
      title: 'Lowongan Software Engineer - Tokopedia',
      category: 'job',
      date: '2026-05-10',
      organizer: 'Tokopedia',
      description: 'Membuka lowongan untuk posisi Software Engineer dengan pengalaman minimal 1 tahun',
      link: 'https://tokopedia.com/careers',
      deadline: '2026-06-01'
    },
  ]);

  const [formData, setFormData] = useState<Omit<InfoPost, 'id'>>({
    title: '',
    category: 'competition',
    date: '',
    organizer: '',
    description: '',
    link: '',
    deadline: ''
  });

  const categoryIcons = {
    competition: Trophy,
    seminar: Users,
    job: Briefcase
  };

  const categoryColors = {
    competition: 'bg-yellow-100 text-yellow-700',
    seminar: 'bg-blue-100 text-blue-700',
    job: 'bg-green-100 text-green-700'
  };

  const categoryLabels = {
    competition: 'Perlombaan',
    seminar: 'Seminar',
    job: 'Lowongan Kerja'
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingPost) {
      setPosts(posts.map(p => p.id === editingPost.id ? { ...formData, id: editingPost.id } : p));
      toast.success('Info post updated successfully!');
    } else {
      const newPost: InfoPost = {
        ...formData,
        id: Date.now().toString()
      };
      setPosts([newPost, ...posts]);
      toast.success('Info post created successfully!');
    }

    resetForm();
  };

  const handleEdit = (post: InfoPost) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      category: post.category,
      date: post.date,
      organizer: post.organizer,
      description: post.description,
      link: post.link || '',
      deadline: post.deadline || ''
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this post?')) {
      setPosts(posts.filter(p => p.id !== id));
      toast.success('Info post deleted successfully!');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      category: 'competition',
      date: '',
      organizer: '',
      description: '',
      link: '',
      deadline: ''
    });
    setEditingPost(null);
    setShowForm(false);
  };

  const filteredPosts = selectedCategory === 'all'
    ? posts
    : posts.filter(p => p.category === selectedCategory);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Info Management</h1>
          <p className="text-gray-600 mt-1">Manage competition, seminar, and job posts</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-colors duration-300"
        >
          {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showForm ? 'Cancel' : 'Add Info Post'}
        </button>
      </div>

      {/* Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-extrabold text-gray-900 mb-6">
              {editingPost ? 'Edit Info Post' : 'Add New Info Post'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                    placeholder="Kompetisi Hackathon Nasional"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                    required
                  >
                    <option value="competition">Perlombaan</option>
                    <option value="seminar">Seminar</option>
                    <option value="job">Lowongan Kerja</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date *
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Organizer *
                  </label>
                  <input
                    type="text"
                    value={formData.organizer}
                    onChange={(e) => setFormData({ ...formData, organizer: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                    placeholder="Kementerian Pendidikan"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Link (optional)
                  </label>
                  <input
                    type="url"
                    value={formData.link}
                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                    placeholder="https://..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Deadline (optional)
                  </label>
                  <input
                    type="date"
                    value={formData.deadline}
                    onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                  placeholder="Describe the competition, seminar, or job..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-colors duration-300"
              >
                {editingPost ? 'Update Post' : 'Create Post'}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
            selectedCategory === 'all'
              ? 'bg-[#751f44] text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          All
        </button>
        {Object.entries(categoryLabels).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setSelectedCategory(key)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
              selectedCategory === key
                ? 'bg-[#751f44] text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Posts List */}
      <div className="grid grid-cols-1 gap-6">
        {filteredPosts.map((post, index) => {
          const Icon = categoryIcons[post.category];
          return (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${
                    post.category === 'competition' ? 'from-yellow-400 to-yellow-600' :
                    post.category === 'seminar' ? 'from-blue-400 to-blue-600' :
                    'from-green-400 to-green-600'
                  } flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-3 py-1 rounded-lg text-xs font-medium ${categoryColors[post.category]}`}>
                        {categoryLabels[post.category]}
                      </span>
                      <span className="text-xs text-gray-500">{post.organizer}</span>
                    </div>
                    <h3 className="text-xl font-extrabold text-gray-900 mb-2">{post.title}</h3>
                    <p className="text-gray-700 text-sm mb-3">{post.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>Date: {new Date(post.date).toLocaleDateString('id-ID')}</span>
                      </div>
                      {post.deadline && (
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>Deadline: {new Date(post.deadline).toLocaleDateString('id-ID')}</span>
                        </div>
                      )}
                    </div>
                    {post.link && (
                      <a
                        href={post.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-[#751f44] hover:underline mt-2 inline-block"
                      >
                        View Details →
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(post)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(post.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredPosts.length === 0 && (
        <div className="bg-white rounded-2xl shadow-md p-12 text-center">
          <Info className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">No posts found</h3>
          <p className="text-gray-600">Add your first info post to get started</p>
        </div>
      )}
    </div>
  );
}
