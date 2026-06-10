import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, X, Award, Calendar, Trophy, FileText } from 'lucide-react';
import { toast } from 'sonner';

interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  certificate?: File | null;
  createdAt: string;
}

export function StudentAchievements() {
  const [showForm, setShowForm] = useState(false);

  const [achievements, setAchievements] = useState<Achievement[]>([
    {
      id: '1',
      title: 'Juara 1 Lomba UI/UX Nasional',
      issuer: 'UXID Conference 2024',
      date: '2024-03-15',
      description: 'Meraih juara pertama dalam kompetisi desain UI/UX tingkat nasional',
      certificate: null,
      createdAt: '2024-03-15'
    }
  ]);

  const [formData, setFormData] = useState({
    title: '',
    issuer: '',
    date: '',
    description: '',
    certificate: null as File | null
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newAchievement: Achievement = {
      id: Date.now().toString(),
      title: formData.title,
      issuer: formData.issuer,
      date: formData.date,
      description: formData.description,
      certificate: formData.certificate,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setAchievements([newAchievement, ...achievements]);

    setFormData({
      title: '',
      issuer: '',
      date: '',
      description: '',
      certificate: null
    });

    setShowForm(false);

    toast.success('Prestasi berhasil ditambahkan!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">
            Prestasi
          </h1>
          <p className="text-gray-600 mt-1">
            Kelola seluruh prestasi, sertifikat, dan penghargaan Anda
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-colors duration-300"
        >
          {showForm ? (
            <X className="w-5 h-5" />
          ) : (
            <Plus className="w-5 h-5" />
          )}

          {showForm ? 'Batal' : 'Tambah Prestasi'}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          <h2 className="text-2xl font-extrabold text-gray-900 mb-6">
            Tambah Prestasi Baru
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nama Prestasi */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama Prestasi *
                </label>

                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      title: e.target.value
                    })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                  required
                />
              </div>

              {/* Penyelenggara */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Penyelenggara / Organisasi *
                </label>

                <input
                  type="text"
                  value={formData.issuer}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      issuer: e.target.value
                    })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                  required
                />
              </div>
            </div>

            {/* Tanggal */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tanggal *
              </label>

              <input
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    date: e.target.value
                  })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                required
              />
            </div>

            {/* Deskripsi */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Deskripsi *
              </label>

              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    description: e.target.value
                  })
                }
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                required
              />
            </div>

            {/* Upload Sertifikat */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Sertifikat (Opsional)
              </label>

              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    certificate: e.target.files?.[0] || null
                  })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
              />

              {formData.certificate && (
                <p className="mt-2 text-sm text-green-600">
                  File dipilih: {formData.certificate.name}
                </p>
              )}
            </div>

            {/* Tombol Simpan */}
            <button
              type="submit"
              className="w-full px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-colors duration-300"
            >
              Simpan Prestasi
            </button>
          </form>
        </motion.div>
      )}

      {/* List Prestasi */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievements.map((achievement, index) => (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.4,
              delay: index * 0.1
            }}
            className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 border-2 border-yellow-200 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Trophy className="w-7 h-7 text-white" />
              </div>

              <div className="flex-1">
                <h3 className="text-xl font-extrabold text-gray-900 mb-2">
                  {achievement.title}
                </h3>

                <p className="text-sm text-gray-700 font-medium mb-2">
                  {achievement.issuer}
                </p>

                <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                  <Calendar className="w-4 h-4" />

                  <span>
                    {new Date(achievement.date).toLocaleDateString(
                      'id-ID',
                      {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      }
                    )}
                  </span>
                </div>

                <p className="text-gray-700 text-sm mb-4">
                  {achievement.description}
                </p>

                {achievement.certificate && (
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-white text-[#751f44] rounded-lg font-medium">
                    <FileText className="w-4 h-4" />
                    {achievement.certificate.name}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}