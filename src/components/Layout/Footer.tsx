import React from 'react';
import { Link } from 'react-router-dom';
import { Github, MessageCircle, Mail, MapPin } from 'lucide-react';
import Logo from '../Common/Logo';

const Footer = () => {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <Logo size={32} />
              <div>
                <div className="text-lg font-bold">Raspberry Pi Indonesia</div>
                <div className="text-sm text-gray-300">Innovation Community</div>
              </div>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Komunitas teknologi Indonesia yang berfokus pada Raspberry Pi dan sistem tertanam. 
              Kami mengembangkan solusi teknologi yang kuat, terukur, dan edukatif.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com/PiLab-Indonesia"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                <MessageCircle size={20} />
              </a>
              <a
                href="mailto:security@pi3.my.id"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Menu Cepat</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-white transition-colors duration-200">Beranda</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors duration-200">Tentang Kami</Link></li>
              <li><Link to="/projects" className="text-gray-300 hover:text-white transition-colors duration-200">Proyek</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-white transition-colors duration-200">Blog</Link></li>
              <li><Link to="/vdp" className="text-gray-300 hover:text-white transition-colors duration-200">Security</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors duration-200">Kontak</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontak</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Mail size={16} />
                <span className="text-gray-300">security@pi3.my.id</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={16} />
                <span className="text-gray-300">Indonesia</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            &copy; {new Date().getFullYear()} Raspberry Pi Innovation Indonesia. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;