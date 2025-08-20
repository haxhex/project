import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { LanguageSwitcher } from '../common/LanguageSwitcher';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: t('nav.home'), href: '/' },
    {
      name: t('nav.products'),
      href: '/products',
      dropdown: [
        { name: t('nav.freshFruits'), href: '/products?category=fruits' },
        { name: t('nav.vegetables'), href: '/products?category=vegetables' },
        { name: t('nav.driedFruits'), href: '/products?category=dried' },
        { name: t('nav.nutsSeeds'), href: '/products?category=nuts' },
      ]
    },
    { name: t('nav.about'), href: '/about' },
    {
      name: t('nav.quality'),
      href: '/certifications',
      dropdown: [
        { name: t('nav.certifications'), href: '/certifications' },
        { name: t('nav.logistics'), href: '/logistics' },
        { name: t('nav.pricing'), href: '/pricing' },
      ]
    },
    { name: t('nav.blog'), href: '/blog' },
    { name: t('nav.contact'), href: '/contact' },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-emerald-800 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-sm">
          <div className="flex items-center space-x-4 mb-2 sm:mb-0">
            <span className="flex items-center">
              <Phone className="w-4 h-4 mr-1" />
              +971 50 123 4567
            </span>
            <span className="flex items-center">
              <Mail className="w-4 h-4 mr-1" />
              export@freshpro.com
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span>🇦🇪 UAE</span>
            <span>🇮🇷 Iran</span>
            <span>🇹🇷 Turkey</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-lg shadow-lg' 
          : 'bg-white/90 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center"
            >
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">FE</span>
                </div>
                <div>
                  <h1 className="font-bold text-xl text-gray-900">FreshExport Pro</h1>
                  <p className="text-xs text-gray-600 hidden sm:block">Premium Quality Exports</p>
                </div>
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navigation.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    to={item.href}
                    className={`flex items-center px-3 py-2 rounded-md text-gray-900 hover:text-emerald-600 hover:bg-emerald-50 transition-colors font-medium ${
                      location.pathname === item.href ? 'text-emerald-600 bg-emerald-50' : ''
                    }`}
                  >
                    {item.name}
                    {item.dropdown && <ChevronDown className="w-4 h-4 ml-1" />}
                  </Link>
                  
                  {/* Dropdown */}
                  <AnimatePresence>
                    {item.dropdown && activeDropdown === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50"
                      >
                        {item.dropdown.map((subItem) => (
                          <Link
                            key={subItem.name}
                            to={subItem.href}
                            className="block px-4 py-2 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors"
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex items-center space-x-4">
              <LanguageSwitcher />
              <Link
                to="/rfq"
                className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white px-4 py-2 rounded-full hover:shadow-lg transition-all duration-300 font-medium text-sm"
              >
                {t('nav.requestQuote')}
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100"
            >
              <div className="px-4 py-4 space-y-2">
                {navigation.map((item) => (
                  <div key={item.name}>
                    <Link
                      to={item.href}
                      className="block text-gray-900 hover:text-emerald-600 font-medium py-2 px-3 rounded-md hover:bg-emerald-50"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                    {item.dropdown && (
                      <div className="ml-4 space-y-1">
                        {item.dropdown.map((subItem) => (
                          <Link
                            key={subItem.name}
                            to={subItem.href}
                            className="block text-gray-600 hover:text-emerald-600 py-1 px-3 rounded-md hover:bg-emerald-50"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <Link
                  to="/rfq"
                  className="block w-full bg-gradient-to-r from-emerald-500 to-blue-600 text-white text-center py-3 rounded-lg font-medium mt-4"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t('nav.requestQuote')}
                </Link>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <LanguageSwitcher />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};