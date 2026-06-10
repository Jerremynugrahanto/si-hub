import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Briefcase,
  User,
  CheckCircle,
  XCircle,
  ExternalLink,
  Github,
  Calendar,
} from 'lucide-react';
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
  rejectionNote?: string;
}

export function AdminPortfolioReview() {
  const [selectedStatus, setSelectedStatus] = useState<string>('pending');

  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const [portfolios, setPortfolios] = useState<Portfolio[]>([
    {
      id: '1',
      title: 'E-Commerce Platform',
      student: 'Ahmad Rizki',
      nim: '2021001',
      category: 'Web Development',
      description:
        'Full-stack e-commerce platform with payment integration using Midtrans API.',
      technologies: ['React', 'Node.js', 'MongoDB'],
      image: 'https://images.unsplash.com/photo-1699495592088-f63b5d1b1e83?w=600',
      demoUrl: 'https://ecommerce-demo.com',
      githubUrl: 'https://github.com/demo',
      submittedAt: '2026-05-01',
      status: 'pending',
    },
    {
      id: '2',
      title: 'Blog Platform',
      student: 'Budi Santoso',
      nim: '2021023',
      category: 'Web Development',
      description: 'Modern blog platform with markdown editor.',
      technologies: ['Next.js', 'Prisma'],
      image: 'https://images.unsplash.com/photo-1565841327951-0c5ccc52cb26?w=600',
      submittedAt: '2026-04-20',
      status: 'rejected',
      rejectionNote: 'UI belum responsive dan fitur login belum aman.',
    },
  ]);

  const handleApprove = (id: string) => {
    setPortfolios((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, status: 'approved' } : p
      )
    );
    toast.success('Portfolio approved');
  };

  const handleRejectConfirm = () => {
    if (!rejectingId) return;

    setPortfolios((prev) =>
      prev.map((p) =>
        p.id === rejectingId
          ? {
              ...p,
              status: 'rejected',
              rejectionNote: rejectReason,
            }
          : p
      )
    );

    toast.success('Portfolio rejected with feedback');

    setRejectingId(null);
    setRejectReason('');
  };

  const filteredPortfolios = portfolios.filter(
    (p) => p.status === selectedStatus
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900">
          Portfolio Review
        </h1>
        <p className="text-gray-600 mt-1">
          Review and manage student portfolios
        </p>
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {['pending', 'approved', 'rejected'].map((status) => (
          <button
            key={status}
            onClick={() => setSelectedStatus(status)}
            className={`px-4 py-2 rounded-lg font-medium ${
              selectedStatus === status
                ? 'bg-[#751f44] text-white'
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-6">
        {filteredPortfolios.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <div className="flex gap-6">
              <img
                src={p.image}
                className="w-40 h-28 object-cover rounded-xl"
              />

              <div className="flex-1">
                <div className="flex justify-between">
                  <h3 className="text-xl font-bold">{p.title}</h3>

                  <span
                    className={`text-xs px-3 py-1 rounded-lg ${
                      p.status === 'pending'
                        ? 'bg-orange-100 text-orange-700'
                        : p.status === 'approved'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {p.status}
                  </span>
                </div>

                <p className="text-sm text-gray-600 mt-1">
                  {p.student} • {p.nim}
                </p>

                <p className="text-sm mt-2">{p.description}</p>

                {/* rejection note */}
                {p.rejectionNote && (
                  <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-xs font-semibold text-red-600">
                      Rejection Note
                    </p>
                    <p className="text-sm text-red-700">
                      {p.rejectionNote}
                    </p>
                  </div>
                )}

                {/* buttons */}
                <div className="flex gap-3 mt-4">
                  {p.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleApprove(p.id)}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() => setRejectingId(p.id)}
                        className="bg-red-600 text-white px-4 py-2 rounded-lg"
                      >
                        Reject
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* MODAL REJECT */}
      {rejectingId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-2xl w-full max-w-md space-y-4">
            <h2 className="text-xl font-bold">Reject Portfolio</h2>

            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              className="w-full border p-3 rounded-xl h-28 text-sm"
              placeholder="Tulis alasan dan bagian yang perlu diperbaiki..."
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setRejectingId(null);
                  setRejectReason('');
                }}
                className="px-4 py-2 bg-gray-200 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleRejectConfirm}
                className="px-4 py-2 bg-red-600 text-white rounded-lg"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}