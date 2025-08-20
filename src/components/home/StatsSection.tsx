import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Globe, Award } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const stats = [
  {
    icon: TrendingUp,
    number: '15+',
    label: 'Years Experience',
    description: 'In international fruit & vegetable export'
  },
  {
    icon: Globe,
    number: '25+',
    label: 'Export Destinations',
    description: 'Across Middle East, Europe & Asia'
  },
  {
    icon: Users,
    number: '200+',
    label: 'Global Clients',
    description: 'Trusted importers & distributors'
  },
  {
    icon: Award,
    number: '12+',
    label: 'Certifications',
    description: 'International quality standards'
  }
];

export const StatsSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-gradient-to-r from-emerald-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-emerald-600 font-semibold mb-2"
          >
            {t('stats.trustedGlobalPartner')}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            {t('stats.exportExcellenceByNumbers')}
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-emerald-500 to-blue-600 rounded-full mb-6 group-hover:scale-110 transition-transform">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</h3>
              <h4 className="text-xl font-semibold text-gray-800 mb-2">{t(`stats.${stat.label.toLowerCase().replace(/[^a-zA-Z]/g, '')}`)}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{t(`stats.${stat.label.toLowerCase().replace(/[^a-zA-Z]/g, '')}Desc`)}</p>
            </motion.div>
          ))}
        </div>

        {/* Additional Trust Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 bg-white rounded-2xl p-8 shadow-lg"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h4 className="text-3xl font-bold text-emerald-600 mb-2">2,500+</h4>
              <p className="text-gray-600">{t('stats.containersExported')}</p>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-blue-600 mb-2">99.2%</h4>
              <p className="text-gray-600">{t('stats.onTimeDelivery')}</p>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-yellow-600 mb-2">4.9/5</h4>
              <p className="text-gray-600">{t('stats.customerSatisfactionScore')}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};