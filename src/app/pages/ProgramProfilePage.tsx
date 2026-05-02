import { motion } from 'motion/react';
import { Award, Users, Target, Eye, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

const lecturers = [
  {
    id: 1,
    name: 'Dr. Andi Wijaya',
    title: 'Ketua Program Studi',
    expertise: 'Web Development, Software Engineering',
    image: 'https://images.unsplash.com/photo-1576558656222-ba66febe3dec?w=400',
    email: 'andi.wijaya@university.ac.id',
  },
  {
    id: 2,
    name: 'Prof. Sri Mulyani',
    title: 'Dosen Senior',
    expertise: 'Data Mining, Machine Learning',
    image: 'https://images.unsplash.com/photo-1769636929388-99eff95d3bf1?w=400',
    email: 'sri.mulyani@university.ac.id',
  },
  {
    id: 3,
    name: 'Ir. Bambang Hermanto',
    title: 'Dosen',
    expertise: 'UI/UX Design, Human-Computer Interaction',
    image: 'https://images.unsplash.com/photo-1762522926157-bcc04bf0b10a?w=400',
    email: 'bambang.h@university.ac.id',
  },
  {
    id: 4,
    name: 'Dr. Dewi Lestari',
    title: 'Dosen',
    expertise: 'Mobile Development, Cloud Computing',
    image: 'https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?w=400',
    email: 'dewi.lestari@university.ac.id',
  },
  {
    id: 5,
    name: 'Prof. Hadi Santoso',
    title: 'Dosen Senior',
    expertise: 'Database Systems, Information Systems',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    email: 'hadi.santoso@university.ac.id',
  },
  {
    id: 6,
    name: 'Dr. Budi Raharjo',
    title: 'Dosen',
    expertise: 'Machine Learning, Artificial Intelligence',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    email: 'budi.raharjo@university.ac.id',
  },
];

export function ProgramProfilePage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#751f44] to-[#9a2857] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
              Profil Program Studi
            </h1>
            <p className="text-xl text-white/90 max-w-2xl">
              Program Studi Sistem Informasi - Mempersiapkan lulusan yang siap bersaing di era digital
            </p>
          </motion.div>
        </div>
      </div>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                Tentang Kami
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Program Studi Sistem Informasi merupakan program studi yang berfokus pada
                pengembangan kompetensi mahasiswa di bidang teknologi informasi, sistem
                informasi, dan manajemen data.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Dengan kurikulum yang dirancang mengikuti perkembangan industri, kami
                mempersiapkan lulusan yang siap bersaing di era digital dengan kemampuan
                teknis yang kuat, pemikiran analitis, dan kreativitas dalam problem solving.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6">
                  <Award className="w-10 h-10 text-[#751f44] mb-3" />
                  <div className="text-3xl font-extrabold text-gray-900 mb-1">A</div>
                  <div className="text-sm text-gray-600">Akreditasi</div>
                </div>
                <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6">
                  <Users className="w-10 h-10 text-[#751f44] mb-3" />
                  <div className="text-3xl font-extrabold text-gray-900 mb-1">500+</div>
                  <div className="text-sm text-gray-600">Mahasiswa Aktif</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1770827401349-3499200c5e61?w=800"
                alt="Campus Building"
                className="rounded-3xl shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl p-10 shadow-lg"
            >
              <div className="w-16 h-16 bg-[#751f44] rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Visi</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Menjadi program studi Sistem Informasi yang unggul, inovatif, dan berdaya
                saing global dalam menghasilkan lulusan yang kompeten di bidang teknologi
                informasi pada tahun 2030.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl p-10 shadow-lg"
            >
              <div className="w-16 h-16 bg-[#751f44] rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Misi</h2>
              <ul className="space-y-3 text-lg text-gray-700">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#751f44] rounded-full mt-2.5 flex-shrink-0" />
                  <span>Menyelenggarakan pendidikan berkualitas tinggi</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#751f44] rounded-full mt-2.5 flex-shrink-0" />
                  <span>Mengembangkan riset dan inovasi teknologi</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#751f44] rounded-full mt-2.5 flex-shrink-0" />
                  <span>Membangun kemitraan dengan industri</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Lecturers */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Dosen Pengampu
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tim pengajar berpengalaman dan berkompeten di bidangnya
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {lecturers.map((lecturer, index) => (
              <Link to={`/lecturers/${lecturer.id}`} key={lecturer.id}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={lecturer.image}
                      alt={lecturer.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white rounded-full p-2">
                        <ArrowRight className="w-5 h-5 text-[#751f44]" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-[#751f44] transition-colors duration-300">
                      {lecturer.name}
                    </h3>
                    <p className="text-sm text-[#751f44] font-medium mb-3">{lecturer.title}</p>
                    <p className="text-sm text-gray-600">{lecturer.expertise}</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
