import { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Upload, Calendar, User, CheckCircle, AlertCircle, Eye, Download } from 'lucide-react';
import { toast } from 'sonner';

interface Thesis {
  title: string;
  supervisor: string;
  coSupervisor?: string;
  startDate: string;
  status: 'proposal' | 'progress' | 'completed';
  progress: number;
  abstract: string;
  chapters: {
    number: number;
    title: string;
    status: 'not-started' | 'in-progress' | 'completed';
  }[];
  documents: {
    proposal?: string;
    chapter1?: string;
    chapter2?: string;
    chapter3?: string;
    chapter4?: string;
    chapter5?: string;
    fullDocument?: string;
  };
}

export function StudentThesis() {
  const [thesis, setThesis] = useState<Thesis>({
    title: 'Implementasi Machine Learning untuk Prediksi Churn Pelanggan E-Commerce',
    supervisor: 'Prof. Sri Mulyani',
    coSupervisor: 'Dr. Budi Raharjo',
    startDate: '2024-02-01',
    status: 'progress',
    progress: 60,
    abstract: 'Penelitian ini bertujuan untuk mengimplementasikan algoritma machine learning dalam memprediksi churn pelanggan pada platform e-commerce. Metode yang digunakan meliputi Random Forest, XGBoost, dan Neural Network untuk menganalisis pola perilaku pelanggan.',
    chapters: [
      { number: 1, title: 'Pendahuluan', status: 'completed' },
      { number: 2, title: 'Tinjauan Pustaka', status: 'completed' },
      { number: 3, title: 'Metodologi Penelitian', status: 'in-progress' },
      { number: 4, title: 'Hasil dan Pembahasan', status: 'not-started' },
      { number: 5, title: 'Kesimpulan dan Saran', status: 'not-started' }
    ],
    documents: {
      proposal: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      chapter1: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      chapter2: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    }
  });

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    title: thesis.title,
    abstract: thesis.abstract
  });

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setThesis({ ...thesis, ...formData });
    setIsEditing(false);
    toast.success('Thesis updated successfully!');
  };

  const statusColors = {
    proposal: 'bg-blue-100 text-blue-700',
    progress: 'bg-yellow-100 text-yellow-700',
    completed: 'bg-green-100 text-green-700'
  };

  const chapterStatusColors = {
    'not-started': 'bg-gray-100 text-gray-600',
    'in-progress': 'bg-yellow-100 text-yellow-700',
    'completed': 'bg-green-100 text-green-700'
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Karya Ilmiah</h1>
          <p className="text-gray-600 mt-1">Unggah dan kelola karya ilmiah Anda</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-colors duration-300"
        >
          {isEditing ? 'Batal' : 'Edit Informasi'}
        </button>
      </div>

      {/* Overview Card */}
      <div className="bg-gradient-to-br from-[#751f44] to-[#9a2857] rounded-2xl p-8 text-white">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            {isEditing ? (
              <form onSubmit={handleUpdate} className="space-y-4">
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl text-gray-900 font-bold text-xl"
                />
                <textarea
                  value={formData.abstract}
                  onChange={(e) => setFormData({ ...formData, abstract: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl text-gray-900"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-white text-[#751f44] rounded-xl font-bold hover:bg-gray-100 transition-colors duration-300"
                >
                  Simpan Perubahan
                </button>
              </form>
            ) : (
              <>
                <h2 className="text-2xl font-extrabold mb-4">{thesis.title}</h2>
                <p className="text-white/90 mb-6">{thesis.abstract}</p>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>Pembimbing utama: {thesis.supervisor}</span>
                  </div>
                  {thesis.coSupervisor && (
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>Pembimbing kedua: {thesis.coSupervisor}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Mulai: {new Date(thesis.startDate).toLocaleDateString('id-ID', { year: 'numeric', month: 'long' })}</span>
                  </div>
                </div>
              </>
            )}
          </div>
          {!isEditing && (
            <span className={`px-4 py-2 rounded-full font-bold ${statusColors[thesis.status]}`}>
              {thesis.status === 'proposal' ? 'Proposal' : thesis.status === 'progress' ? 'In Progress' : 'Completed'}
            </span>
          )}
        </div>

        {/* Progress Bar */}
        {!isEditing && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Overall Progress</span>
              <span className="text-sm font-bold">{thesis.progress}%</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3">
              <div
                className="bg-white h-3 rounded-full transition-all duration-500"
                style={{ width: `${thesis.progress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Chapters */}
      <div className="bg-white rounded-2xl shadow-md p-8">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Chapters</h2>
        <div className="space-y-4">
          {thesis.chapters.map((chapter) => (
            <motion.div
              key={chapter.number}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: chapter.number * 0.1 }}
              className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200"
            >
              <div className="w-12 h-12 bg-[#751f44] rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-lg">{chapter.number}</span>
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900">BAB {chapter.number}</h3>
                <p className="text-sm text-gray-600">{chapter.title}</p>
              </div>
              <span className={`px-4 py-2 rounded-full font-medium text-sm ${chapterStatusColors[chapter.status]}`}>
                {chapter.status === 'completed' ? (
                  <span className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    selesai
                  </span>
                ) : chapter.status === 'in-progress' ? (
                  <span className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    sedang dikerjakan
                  </span>
                ) : (
                  'Not Started'
                )}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Documents */}
      <div className="bg-white rounded-2xl shadow-md p-8">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Documents</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(thesis.documents).map(([key, url]) => (
            url && (
              <div
                key={key}
                className="p-4 border-2 border-gray-200 rounded-xl hover:border-[#751f44] hover:bg-[#751f44]/5 transition-all duration-300 group"
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors duration-300">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900">
                      {key === 'proposal' ? 'Proposal' :
                       key === 'fullDocument' ? 'Full Document' :
                       `Chapter ${key.replace('chapter', '')}`}
                    </p>
                    <p className="text-xs text-gray-500">PDF Document</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#751f44] text-white rounded-lg hover:bg-[#5a1734] transition-colors duration-300"
                  >
                    <Eye className="w-4 h-4" />
                    <span className="text-sm font-medium">View PDF</span>
                  </a>
                  <a
                    href={url}
                    download
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-300"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )
          ))}

          {/* Upload New */}
          <label className="flex flex-col items-center justify-center gap-4 p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-[#751f44] hover:bg-[#751f44]/5 transition-all duration-300 cursor-pointer group min-h-[140px]">
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-gray-200 transition-colors duration-300">
              <Upload className="w-6 h-6 text-gray-600" />
            </div>
            <div className="text-center">
              <p className="font-bold text-gray-900">Upload Document</p>
              <p className="text-xs text-gray-500">PDF, max 10MB</p>
            </div>
            <input
              type="file"
              className="hidden"
              accept=".pdf"
              onChange={(e) => {
                if (e.target.files?.[0]) {
                  toast.success('Document uploaded! (Demo mode)');
                }
              }}
            />
          </label>
        </div>
      </div>
    </div>
  );
}
