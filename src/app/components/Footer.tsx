import { Link } from 'react-router';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#751f44] rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">SI</span>
              </div>
              <div>
                <div className="font-bold text-lg">Sistem Informasi</div>
                <div className="text-xs text-gray-400">Universitas</div>
              </div>
            </div>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>Jl. Kampus Universitas No. 123, Kota, Provinsi 12345</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span>+62 21 1234 5678</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span>info@si.ac.id</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link to="/" className="hover:text-[#751f44] transition-colors duration-200">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-[#751f44] transition-colors duration-200">
                  Mata Kuliah
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-[#751f44] transition-colors duration-200">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/program-profile" className="hover:text-[#751f44] transition-colors duration-200">
                  Profil Program
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-bold text-lg mb-6">Connect With Us</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#751f44] transition-colors duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#751f44] transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#751f44] transition-colors duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#751f44] transition-colors duration-300"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
            <p className="mt-6 text-sm text-gray-400">
              Follow us for the latest updates, student achievements, and program news.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Program Studi Sistem Informasi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
