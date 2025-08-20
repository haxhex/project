import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Download, MessageCircle, Star, Shield, Truck, Globe } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const heroSlides = [
  {
    image: 'https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    title: 'Premium Fresh Fruits Export',
    subtitle: 'From Farm to Global Markets',
    description: 'Certified organic fruits with full traceability and cold-chain logistics'
  },
  {
    image: 'https://images.pexels.com/photos/1656663/pexels-photo-1656663.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    subtitle: 'Quality Vegetables Export',
    title: 'Farm-Fresh Vegetables',
    description: 'GLOBALG.A.P certified vegetables with sustainable packaging solutions'
  },
  {
    image: 'https://images.pexels.com/photos/1171170/pexels-photo-1171170.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    title: 'Dried Fruits & Nuts',
    subtitle: 'Premium Quality Exports',
    description: 'Traditional processing methods with modern quality standards'
  }
];

export const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Slideshow */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroSlides[currentSlide].image})` }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white space-y-8"
            >
              <div className="space-y-4">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-emerald-400 font-medium text-lg"
                >
                  {t(`hero.subtitle${currentSlide + 1}`)}
                </motion.p>
                <motion.h1
                  key={currentSlide}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-5xl lg:text-7xl font-bold leading-tight"
                >
                  {t(`hero.title${currentSlide + 1}`)}
                </motion.h1>
                <motion.p
                  key={`desc-${currentSlide}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="text-xl text-gray-200 max-w-lg leading-relaxed"
                >
                  {t(`hero.description${currentSlide + 1}`)}
                </motion.p>
              </div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-wrap items-center gap-6 text-sm"
              >
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-yellow-400" />
                  <span>{t('hero.globalGAPCertified')}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Truck className="w-5 h-5 text-blue-400" />
                  <span>{t('hero.coldChainLogistics')}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="w-5 h-5 text-green-400" />
                  <span>{t('hero.exportDestinations')}</span>
                </div>
              </motion.div>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link
                  to="/rfq"
                  className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white px-8 py-4 rounded-full hover:shadow-2xl transition-all duration-300 font-semibold flex items-center justify-center group"
                >
                  {t('hero.requestQuoteNow')}
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300 font-semibold flex items-center justify-center">
                  <Download className="w-5 h-5 mr-2" />
                  {t('hero.downloadCatalog')}
                </button>
                <button className="bg-green-600 text-white px-6 py-4 rounded-full hover:bg-green-700 transition-colors flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  {t('hero.whatsapp')}
                </button>
              </motion.div>
            </motion.div>

            {/* Sidebar Quick Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20"
            >
              <h3 className="text-2xl font-bold text-white mb-6">{t('hero.quickExportInfo')}</h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-emerald-400 font-semibold mb-2">{t('hero.responseTime')}</h4>
                  <p className="text-white">{t('hero.responseTime24h')}</p>
                </div>
                
                <div>
                  <h4 className="text-emerald-400 font-semibold mb-2">{t('hero.minimumOrders')}</h4>
                  <p className="text-white">{t('hero.flexibleMOQ')}</p>
                </div>
                
                <div>
                  <h4 className="text-emerald-400 font-semibold mb-2">{t('hero.paymentTerms')}</h4>
                  <p className="text-white">{t('hero.paymentAccepted')}</p>
                </div>
                
                <div>
                  <h4 className="text-emerald-400 font-semibold mb-2">{t('hero.shipping')}</h4>
                  <p className="text-white">{t('hero.shippingAvailable')}</p>
                </div>

                <div className="pt-4 border-t border-white/20">
                  <div className="flex items-center space-x-2 mb-2">
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  </div>
                  <p className="text-sm text-gray-200">4.9/5 {t('hero.customerSatisfaction')}</p>
                  <p className="text-xs text-gray-300">{t('hero.basedOnReviews')}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-emerald-400 w-8' 
                : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </section>
  );
};