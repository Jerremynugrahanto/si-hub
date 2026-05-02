import { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, User, Calendar, CheckCircle, Clock, AlertCircle, ChevronDown, ChevronUp, MessageSquare, Eye, Download } from 'lucide-react';

interface Chapter {
  id: string;
  number: number;
  title: string;
  status: 'not-started' | 'in-progress' | 'submitted' | 'approved' | 'revision';
  submittedAt?: string;
  feedback?: string;
  pdfUrl?: string;
}

interface ThesisStudent {
  id: string;
  name: string;
  nim: string;
  title: string;
  topic: string;
  startDate: string;
  status: 'proposal' | 'progress' | 'review' | 'approved';
  progress: number;
  chapters: Chapter[];
  lastUpdate: string;
}

export function LecturerThesisReview() {
  const [selectedStudent, setSelectedStudent] = useState<ThesisStudent | null>(null);
  const [expandedChapter, setExpandedChapter] = useState<string | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackChapter, setFeedbackChapter] = useState<string | null>(null);

  const students: ThesisStudent[] = [
    {
      id: '1',
      name: 'Siti Nurhaliza',
      nim: '2021015',
      title: 'Machine Learning for Sentiment Analysis on Indonesian Social Media',
      topic: 'Artificial Intelligence',
      startDate: 'January 2026',
      status: 'review',
      progress: 65,
      lastUpdate: '2 days ago',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Pendahuluan',
          status: 'approved',
          submittedAt: '15 March 2026',
          pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Tinjauan Pustaka',
          status: 'approved',
          submittedAt: '28 March 2026',
          pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Metodologi Penelitian',
          status: 'submitted',
          submittedAt: '29 April 2026',
          pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Hasil dan Pembahasan',
          status: 'in-progress',
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Kesimpulan dan Saran',
          status: 'not-started',
        },
      ],
    },
    {
      id: '2',
      name: 'Ahmad Rizki',
      nim: '2021001',
      title: 'Blockchain Technology for Supply Chain Management in Indonesia',
      topic: 'Blockchain & IoT',
      startDate: 'February 2026',
      status: 'progress',
      progress: 45,
      lastUpdate: '1 week ago',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Pendahuluan',
          status: 'approved',
          submittedAt: '1 March 2026',
          pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Tinjauan Pustaka',
          status: 'revision',
          submittedAt: '20 March 2026',
          feedback: 'Please add more recent references from 2024-2026. The blockchain section needs more depth on consensus mechanisms.',
          pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Metodologi Penelitian',
          status: 'in-progress',
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Hasil dan Pembahasan',
          status: 'not-started',
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Kesimpulan dan Saran',
          status: 'not-started',
        },
      ],
    },
    {
      id: '3',
      name: 'Dewi Lestari',
      nim: '2021008',
      title: 'Mobile Application Development for Health Monitoring System',
      topic: 'Mobile Computing',
      startDate: 'December 2025',
      status: 'review',
      progress: 80,
      lastUpdate: '3 days ago',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Pendahuluan',
          status: 'approved',
          submittedAt: '10 January 2026',
          pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Tinjauan Pustaka',
          status: 'approved',
          submittedAt: '25 January 2026',
          pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Metodologi Penelitian',
          status: 'approved',
          submittedAt: '15 February 2026',
          pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Hasil dan Pembahasan',
          status: 'approved',
          submittedAt: '28 March 2026',
          pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Kesimpulan dan Saran',
          status: 'submitted',
          submittedAt: '28 April 2026',
          pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        },
      ],
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-700';
      case 'submitted':
        return 'bg-blue-100 text-blue-700';
      case 'revision':
        return 'bg-orange-100 text-orange-700';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4" />;
      case 'submitted':
        return <FileText className="w-4 h-4" />;
      case 'revision':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const handleChapterAction = (chapterId: string, action: 'approve' | 'revision') => {
    if (!selectedStudent) return;

    if (action === 'revision' && !feedbackText.trim()) {
      alert('Please provide feedback for revision');
      return;
    }

    const updatedChapters = selectedStudent.chapters.map(ch =>
      ch.id === chapterId
        ? {
            ...ch,
            status: action === 'approve' ? ('approved' as const) : ('revision' as const),
            feedback: action === 'revision' ? feedbackText : undefined,
          }
        : ch
    );

    setSelectedStudent({ ...selectedStudent, chapters: updatedChapters });
    setFeedbackText('');
    setFeedbackChapter(null);
  };

  if (selectedStudent) {
    return (
      <div className="space-y-6">
        {/* Back Button */}
        <button
          onClick={() => setSelectedStudent(null)}
          className="flex items-center gap-2 text-gray-600 hover:text-[#751f44] transition-colors duration-200"
        >
          <ChevronDown className="w-5 h-5 rotate-90" />
          <span className="font-medium">Back to Students</span>
        </button>

        {/* Student Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-[#751f44] to-[#9a2857] rounded-2xl shadow-lg p-8 text-white"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold">{selectedStudent.name}</h2>
                  <p className="text-white/80">{selectedStudent.nim}</p>
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2">{selectedStudent.title}</h3>
              <div className="flex items-center gap-4 text-sm text-white/90">
                <span>Topic: {selectedStudent.topic}</span>
                <span>•</span>
                <span>Started: {selectedStudent.startDate}</span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Overall Progress</span>
              <span className="text-sm font-bold">{selectedStudent.progress}%</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3">
              <div
                className="bg-white rounded-full h-3 transition-all duration-500"
                style={{ width: `${selectedStudent.progress}%` }}
              ></div>
            </div>
          </div>
        </motion.div>

        {/* Chapters */}
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Thesis Chapters</h2>
          <div className="space-y-4">
            {selectedStudent.chapters.map((chapter) => (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-md overflow-hidden"
              >
                <div
                  onClick={() => setExpandedChapter(expandedChapter === chapter.id ? null : chapter.id)}
                  className="p-6 cursor-pointer hover:bg-gray-50 transition-colors duration-200"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl font-extrabold text-gray-300">
                          {chapter.number}
                        </span>
                        <div>
                          <h3 className="font-bold text-gray-900">{chapter.title}</h3>
                          {chapter.submittedAt && (
                            <p className="text-sm text-gray-500">Submitted: {chapter.submittedAt}</p>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-medium ${getStatusColor(chapter.status)}`}>
                        {getStatusIcon(chapter.status)}
                        {chapter.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </span>
                      {(chapter.status === 'submitted' || chapter.status === 'revision' || chapter.status === 'approved') && chapter.pdfUrl ? (
                        expandedChapter === chapter.id ? (
                          <ChevronUp className="w-5 h-5 text-gray-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        )
                      ) : null}
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {expandedChapter === chapter.id && (chapter.status === 'submitted' || chapter.status === 'revision' || chapter.status === 'approved') && (
                  <div className="px-6 pb-6 border-t border-gray-200 pt-4 space-y-4">
                    {/* PDF Viewer */}
                    {chapter.pdfUrl && (
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <FileText className="w-5 h-5 text-blue-600" />
                            <span className="text-sm font-medium text-blue-900">Document PDF</span>
                          </div>
                          <span className="text-xs text-blue-700">Submitted: {chapter.submittedAt}</span>
                        </div>
                        <div className="flex gap-2">
                          <a
                            href={chapter.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300"
                          >
                            <Eye className="w-4 h-4" />
                            <span className="text-sm font-medium">View PDF</span>
                          </a>
                          <a
                            href={chapter.pdfUrl}
                            download
                            className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors duration-300"
                          >
                            <Download className="w-4 h-4" />
                            <span className="text-sm font-medium">Download</span>
                          </a>
                        </div>
                      </div>
                    )}

                    {chapter.feedback && (
                      <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl">
                        <div className="flex items-start gap-2 mb-2">
                          <MessageSquare className="w-4 h-4 text-orange-600 mt-0.5" />
                          <span className="text-sm font-medium text-orange-800">Previous Feedback</span>
                        </div>
                        <p className="text-sm text-orange-700">{chapter.feedback}</p>
                      </div>
                    )}

                    {feedbackChapter === chapter.id ? (
                      <div className="space-y-3">
                        <textarea
                          value={feedbackText}
                          onChange={(e) => setFeedbackText(e.target.value)}
                          placeholder="Enter your feedback for revision..."
                          rows={4}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44] resize-none"
                        />
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleChapterAction(chapter.id, 'revision')}
                            className="px-4 py-2 bg-orange-600 text-white rounded-xl hover:bg-orange-700 transition-colors duration-200"
                          >
                            Send Revision Request
                          </button>
                          <button
                            onClick={() => {
                              setFeedbackChapter(null);
                              setFeedbackText('');
                            }}
                            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors duration-200"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : chapter.status !== 'approved' ? (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleChapterAction(chapter.id, 'approve')}
                          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors duration-200"
                        >
                          <CheckCircle className="w-4 h-4" />
                          Approve Chapter
                        </button>
                        <button
                          onClick={() => setFeedbackChapter(chapter.id)}
                          className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-xl hover:bg-orange-700 transition-colors duration-200"
                        >
                          <AlertCircle className="w-4 h-4" />
                          Request Revision
                        </button>
                      </div>
                    ) : (
                      <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span className="text-sm font-medium text-green-800">Chapter telah disetujui</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Thesis Review</h1>
        <p className="text-gray-600">Monitor and review thesis progress of your students</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Total Students</span>
            <User className="w-5 h-5 text-blue-500" />
          </div>
          <p className="text-3xl font-extrabold text-gray-900">{students.length}</p>
        </div>
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">In Progress</span>
            <Clock className="w-5 h-5 text-yellow-500" />
          </div>
          <p className="text-3xl font-extrabold text-gray-900">
            {students.filter(s => s.status === 'progress').length}
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Under Review</span>
            <FileText className="w-5 h-5 text-orange-500" />
          </div>
          <p className="text-3xl font-extrabold text-gray-900">
            {students.filter(s => s.status === 'review').length}
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Approved</span>
            <CheckCircle className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-3xl font-extrabold text-gray-900">
            {students.filter(s => s.status === 'approved').length}
          </p>
        </div>
      </div>

      {/* Students List */}
      <div className="grid grid-cols-1 gap-6">
        {students.map((student) => (
          <motion.div
            key={student.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setSelectedStudent(student)}
            className="bg-white rounded-2xl shadow-md p-6 cursor-pointer hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-12 h-12 bg-[#751f44] rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-gray-900">{student.name}</h3>
                    <span className="text-sm text-gray-500">• {student.nim}</span>
                  </div>
                  <p className="text-sm text-gray-700 font-medium mb-2">{student.title}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {student.startDate}
                    </span>
                    <span>•</span>
                    <span>{student.topic}</span>
                    <span>•</span>
                    <span>Updated {student.lastUpdate}</span>
                  </div>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-lg text-sm font-medium ${getStatusColor(student.status)}`}>
                {student.status.replace(/\b\w/g, l => l.toUpperCase())}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">Progress</span>
                <span className="text-sm font-bold text-[#751f44]">{student.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-[#751f44] rounded-full h-2 transition-all duration-500"
                  style={{ width: `${student.progress}%` }}
                ></div>
              </div>
            </div>

            {/* Chapter Status Summary */}
            <div className="mt-4 flex items-center gap-2 flex-wrap">
              {student.chapters.map((chapter) => (
                <div
                  key={chapter.id}
                  className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(chapter.status)}`}
                >
                  Ch{chapter.number}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
