import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram,
  Award, Shield, Truck, Globe
} from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">FE</span>
              </div>
              <div>
                <h3 className="font-bold text-xl">FreshExport Pro</h3>
                <p className="text-gray-400 text-sm">Premium Quality Exports</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Leading exporter of premium fresh fruits and vegetables with over 15 years of 
              experience in international trade. Certified quality, reliable logistics.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
              <Linkedin className="w-5 h-5 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 text-gray-400 hover:text-pink-400 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: 'About Us', href: '/about' },
                { name: 'Products', href: '/products' },
                { name: 'Certifications', href: '/certifications' },
                { name: 'Logistics', href: '/logistics' },
                { name: 'Pricing', href: '/pricing' },
                { name: 'Blog', href: '/blog' },
                { name: 'FAQ', href: '/faq' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-emerald-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-white">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-gray-300">
                  <p className="font-medium">UAE Office:</p>
                  <p>Dubai International City</p>
                  <p>P.O. Box 12345, Dubai, UAE</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-emerald-400" />
                <span className="text-sm text-gray-300">+971 50 123 4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-emerald-400" />
                <span className="text-sm text-gray-300">export@freshpro.com</span>
              </div>
            </div>
          </div>

          {/* Trust Indicators */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-white">Trust & Quality</h4>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-yellow-400" />
                  <span className="text-xs text-gray-300">GLOBALG.A.P</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-blue-400" />
                  <span className="text-xs text-gray-300">HACCP</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Truck className="w-5 h-5 text-green-400" />
                  <span className="text-xs text-gray-300">ISO 22000</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="w-5 h-5 text-purple-400" />
                  <span className="text-xs text-gray-300">BRC</span>
                </div>
              </div>
              <div className="bg-gray-800 rounded-lg p-4">
                <h5 className="font-medium text-sm mb-2">Export Destinations</h5>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Serving 25+ countries across Middle East, Europe, Asia, and Africa 
                  with reliable cold-chain logistics.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} FreshExport Pro. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </Link>
            <Link to="/compliance" className="text-gray-400 hover:text-white text-sm transition-colors">
              Compliance
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};