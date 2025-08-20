import React from 'react';
import { motion } from 'framer-motion';
import { Building, Globe } from 'lucide-react';

const clients = [
  { name: 'Global Fresh Ltd', country: 'UAE', logo: Building },
  { name: 'Euro Import Co', country: 'Germany', logo: Building },
  { name: 'Asia Trading Hub', country: 'Singapore', logo: Building },
  { name: 'Fresh Market Inc', country: 'Turkey', logo: Building },
  { name: 'Premium Foods', country: 'Saudi Arabia', logo: Building },
  { name: 'Quality Imports', country: 'Kuwait', logo: Building },
  { name: 'Fresh Logistics', country: 'Qatar', logo: Building },
  { name: 'Export Partners', country: 'Oman', logo: Building }
];

const destinations = [
  'United Arab Emirates', 'Saudi Arabia', 'Kuwait', 'Qatar', 'Oman', 'Bahrain',
  'Turkey', 'Germany', 'Netherlands', 'France', 'Italy', 'Spain',
  'Singapore', 'Malaysia', 'Thailand', 'Hong Kong', 'South Korea', 'Japan',
  'Russia', 'Kazakhstan', 'Uzbekistan', 'Azerbaijan', 'Armenia', 'Georgia'
];

export const ClientsSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-emerald-600 font-semibold mb-2"
          >
            Global Network
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Trusted by Global Partners
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Building long-term relationships with leading importers and distributors worldwide
          </motion.p>
        </div>

        {/* Client Logos */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Our Key Partners</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
            {clients.map((client, index) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow text-center group"
              >
                <client.logo className="w-8 h-8 text-gray-400 group-hover:text-emerald-600 transition-colors mx-auto mb-2" />
                <h4 className="font-semibold text-xs text-gray-900 mb-1">{client.name}</h4>
                <p className="text-xs text-gray-500">{client.country}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Export Destinations */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          <div className="text-center mb-8">
            <Globe className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Export Destinations</h3>
            <p className="text-gray-600">Delivering premium quality to markets across the globe</p>
          </div>

          {/* Destinations Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {destinations.map((destination, index) => (
              <motion.div
                key={destination}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-lg px-4 py-2 text-center hover:shadow-md transition-shadow"
              >
                <span className="text-gray-700 text-sm font-medium">{destination}</span>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pt-8 border-t border-gray-100">
            <div className="text-center">
              <h4 className="text-3xl font-bold text-emerald-600 mb-2">25+</h4>
              <p className="text-gray-600">Export Destinations</p>
            </div>
            <div className="text-center">
              <h4 className="text-3xl font-bold text-blue-600 mb-2">200+</h4>
              <p className="text-gray-600">Active Partners</p>
            </div>
            <div className="text-center">
              <h4 className="text-3xl font-bold text-purple-600 mb-2">15+</h4>
              <p className="text-gray-600">Years Partnership</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};