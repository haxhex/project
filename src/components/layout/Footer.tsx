import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram,
  Award, Shield, Truck, Globe
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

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
                <p className="text-gray-400 text-sm">{t('footer.premiumQualityExports')}</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {t('footer.companyDescription')}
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
            <h4 className="font-semibold text-lg mb-4 text-white">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2">
              {[
                { name: t('footer.aboutUs'), href: '/about' },
                { name: t('footer.products'), href: '/products' },
                { name: t('footer.certifications'), href: '/certifications' },
                { name: t('footer.logistics'), href: '/logistics' },
                { name: t('footer.pricing'), href: '/pricing' },
                { name: t('footer.blog'), href: '/blog' },
                { name: t('footer.faq'), href: '/faq' },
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
            <h4 className="font-semibold text-lg mb-4 text-white">{t('footer.contactInfo')}</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-gray-300">
                  <p className="font-medium">{t('footer.uaeOffice')}</p>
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
            <h4 className="font-semibold text-lg mb-4 text-white">{t('footer.trustQuality')}</h4>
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
                <h5 className="font-medium text-sm mb-2">{t('footer.exportDestinations')}</h5>
                <p className="text-gray-400 text-xs leading-relaxed">
                  {t('footer.exportDestinationsDesc')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} FreshExport Pro. {t('footer.allRightsReserved')}
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">{t('footer.privacyPolicy')}</Link>
            <Link to="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">{t('footer.termsOfService')}</Link>
            <Link to="/compliance" className="text-gray-400 hover:text-white text-sm transition-colors">{t('footer.compliance')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};