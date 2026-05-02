import { useState } from 'react';
import { motion } from 'motion/react';
import { User, GraduationCap, Mail, Phone, MapPin, Save, Edit, BookOpen, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../contexts/AuthContext';

interface Education {
  degree: string;
  major: string;
  university: string;
  year: string;
}

interface ProfileData {
  about: string;
  education: {
    s1: Education;
    s2: Education;
    s3: Education;
  };
  contact: {
    email: string;
    phone: string;
    office: string;
  };
}

export function LecturerProfile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);

  // Mock data - in real app, fetch from API
  const [profileData, setProfileData] = useState<ProfileData>({
    about: 'Dosen di Program Studi Sistem Informasi dengan fokus penelitian pada Web Development dan Software Engineering. Berpengalaman mengajar lebih dari 10 tahun di bidang pemrograman dan pengembangan sistem informasi.',
    education: {
      s1: {
        degree: 'S1 Teknik Informatika',
        major: 'Teknik Informatika',
        university: 'Universitas Indonesia',
        year: '2005'
      },
      s2: {
        degree: 'S2 Ilmu Komputer',
        major: 'Software Engineering',
        university: 'Institut Teknologi Bandung',
        year: '2008'
      },
      s3: {
        degree: 'S3 Ilmu Komputer',
        major: 'Information Systems',
        university: 'Universitas Gadjah Mada',
        year: '2013'
      }
    },
    contact: {
      email: 'andi.wijaya@university.ac.id',
      phone: '+62 812-3456-7890',
      office: 'Gedung Informatika Lt. 3, Ruang 305'
    }
  });

  // Mock courses data - in real app, fetch from course management where lecturer is assigned
  const myCourses = [
    {
      id: '1',
      code: 'SI-301',
      name: 'Pemrograman Web',
      semester: 'Genap 2024/2025',
      credits: '3 SKS',
      students: 42
    },
    {
      id: '2',
      code: 'SI-401',
      name: 'Pengembangan Aplikasi Mobile',
      semester: 'Genap 2024/2025',
      credits: '3 SKS',
      students: 31
    },
  ];

  const [formData, setFormData] = useState(profileData);

  const handleSave = () => {
    setProfileData(formData);
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  const handleCancel = () => {
    setFormData(profileData);
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">My Profile</h1>
          <p className="text-gray-600 mt-1">Manage your public profile information</p>
        </div>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-colors duration-300"
          >
            <Edit className="w-5 h-5" />
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleCancel}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-300 transition-colors duration-300"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-6 py-3 bg-[#751f44] text-white rounded-xl font-bold hover:bg-[#5a1734] transition-colors duration-300"
            >
              <Save className="w-5 h-5" />
              Save Changes
            </button>
          </div>
        )}
      </div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-[#751f44] to-[#9a2857] rounded-2xl p-8 text-white"
      >
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <User className="w-12 h-12" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-extrabold mb-1">{user?.name}</h2>
            <p className="text-white/90 mb-2">NIP: {user?.nip}</p>
            <p className="text-sm text-white/80">Dosen - Program Studi Sistem Informasi</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <h3 className="text-xl font-extrabold text-gray-900 mb-4">Tentang</h3>
            {isEditing ? (
              <textarea
                value={formData.about}
                onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#751f44]"
                placeholder="Ceritakan tentang diri Anda..."
              />
            ) : (
              <p className="text-gray-700 leading-relaxed">{profileData.about}</p>
            )}
          </motion.div>

          {/* Education Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <h3 className="text-xl font-extrabold text-gray-900 mb-6 flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-[#751f44]" />
              Pendidikan
            </h3>
            <div className="space-y-6">
              {/* S1 */}
              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-bold text-gray-900 mb-2">S1 (Sarjana)</h4>
                {isEditing ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={formData.education.s1.degree}
                      onChange={(e) => setFormData({
                        ...formData,
                        education: {
                          ...formData.education,
                          s1: { ...formData.education.s1, degree: e.target.value }
                        }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#751f44] text-sm"
                      placeholder="Gelar & Jurusan"
                    />
                    <input
                      type="text"
                      value={formData.education.s1.university}
                      onChange={(e) => setFormData({
                        ...formData,
                        education: {
                          ...formData.education,
                          s1: { ...formData.education.s1, university: e.target.value }
                        }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#751f44] text-sm"
                      placeholder="Universitas"
                    />
                    <input
                      type="text"
                      value={formData.education.s1.year}
                      onChange={(e) => setFormData({
                        ...formData,
                        education: {
                          ...formData.education,
                          s1: { ...formData.education.s1, year: e.target.value }
                        }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#751f44] text-sm"
                      placeholder="Tahun Lulus"
                    />
                  </div>
                ) : (
                  <>
                    <p className="text-gray-900 font-medium">{profileData.education.s1.degree}</p>
                    <p className="text-gray-600 text-sm">{profileData.education.s1.university}</p>
                    <p className="text-gray-500 text-sm">Lulus: {profileData.education.s1.year}</p>
                  </>
                )}
              </div>

              {/* S2 */}
              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-bold text-gray-900 mb-2">S2 (Magister)</h4>
                {isEditing ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={formData.education.s2.degree}
                      onChange={(e) => setFormData({
                        ...formData,
                        education: {
                          ...formData.education,
                          s2: { ...formData.education.s2, degree: e.target.value }
                        }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#751f44] text-sm"
                      placeholder="Gelar & Jurusan"
                    />
                    <input
                      type="text"
                      value={formData.education.s2.university}
                      onChange={(e) => setFormData({
                        ...formData,
                        education: {
                          ...formData.education,
                          s2: { ...formData.education.s2, university: e.target.value }
                        }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#751f44] text-sm"
                      placeholder="Universitas"
                    />
                    <input
                      type="text"
                      value={formData.education.s2.year}
                      onChange={(e) => setFormData({
                        ...formData,
                        education: {
                          ...formData.education,
                          s2: { ...formData.education.s2, year: e.target.value }
                        }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#751f44] text-sm"
                      placeholder="Tahun Lulus"
                    />
                  </div>
                ) : (
                  <>
                    <p className="text-gray-900 font-medium">{profileData.education.s2.degree}</p>
                    <p className="text-gray-600 text-sm">{profileData.education.s2.university}</p>
                    <p className="text-gray-500 text-sm">Lulus: {profileData.education.s2.year}</p>
                  </>
                )}
              </div>

              {/* S3 */}
              <div className="border-l-4 border-[#751f44] pl-4">
                <h4 className="font-bold text-gray-900 mb-2">S3 (Doktor)</h4>
                {isEditing ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={formData.education.s3.degree}
                      onChange={(e) => setFormData({
                        ...formData,
                        education: {
                          ...formData.education,
                          s3: { ...formData.education.s3, degree: e.target.value }
                        }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#751f44] text-sm"
                      placeholder="Gelar & Jurusan"
                    />
                    <input
                      type="text"
                      value={formData.education.s3.university}
                      onChange={(e) => setFormData({
                        ...formData,
                        education: {
                          ...formData.education,
                          s3: { ...formData.education.s3, university: e.target.value }
                        }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#751f44] text-sm"
                      placeholder="Universitas"
                    />
                    <input
                      type="text"
                      value={formData.education.s3.year}
                      onChange={(e) => setFormData({
                        ...formData,
                        education: {
                          ...formData.education,
                          s3: { ...formData.education.s3, year: e.target.value }
                        }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#751f44] text-sm"
                      placeholder="Tahun Lulus"
                    />
                  </div>
                ) : (
                  <>
                    <p className="text-gray-900 font-medium">{profileData.education.s3.degree}</p>
                    <p className="text-gray-600 text-sm">{profileData.education.s3.university}</p>
                    <p className="text-gray-500 text-sm">Lulus: {profileData.education.s3.year}</p>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <h3 className="text-xl font-extrabold text-gray-900 mb-6">Kontak</h3>
            <div className="space-y-4">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                  <Mail className="w-4 h-4 text-[#751f44]" />
                  Email
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    value={formData.contact.email}
                    onChange={(e) => setFormData({
                      ...formData,
                      contact: { ...formData.contact, email: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#751f44] text-sm"
                  />
                ) : (
                  <p className="text-gray-900 text-sm">{profileData.contact.email}</p>
                )}
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                  <Phone className="w-4 h-4 text-[#751f44]" />
                  Telepon
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={formData.contact.phone}
                    onChange={(e) => setFormData({
                      ...formData,
                      contact: { ...formData.contact, phone: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#751f44] text-sm"
                  />
                ) : (
                  <p className="text-gray-900 text-sm">{profileData.contact.phone}</p>
                )}
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 text-[#751f44]" />
                  Ruang Kantor
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.contact.office}
                    onChange={(e) => setFormData({
                      ...formData,
                      contact: { ...formData.contact, office: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#751f44] text-sm"
                  />
                ) : (
                  <p className="text-gray-900 text-sm">{profileData.contact.office}</p>
                )}
              </div>
            </div>
          </motion.div>

          {/* Courses Taught */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <h3 className="text-xl font-extrabold text-gray-900 mb-6 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#751f44]" />
              Mata Kuliah
            </h3>
            <div className="space-y-3">
              {myCourses.map((course) => (
                <div
                  key={course.id}
                  className="p-3 bg-gray-50 rounded-xl border border-gray-200"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-gray-500">{course.code}</span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-500">{course.credits}</span>
                  </div>
                  <p className="font-bold text-gray-900 text-sm">{course.name}</p>
                  <div className="flex items-center gap-2 mt-2 text-xs text-gray-600">
                    <Calendar className="w-3 h-3" />
                    <span>{course.semester}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-4">
              * Mata kuliah otomatis ditampilkan berdasarkan data dari Course Management
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
