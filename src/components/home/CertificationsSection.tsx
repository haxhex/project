import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, CheckCircle, Download, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const certifications = [
  {
    name: 'GLOBALG.A.P',
    description: 'Good Agricultural Practices certification ensuring sustainable farming',
    logo: Shield,
    color: 'text-green-600',
    bgColor: 'bg-green-50'
  },
  {
    name: 'HACCP',
    description: 'Hazard Analysis Critical Control Points for food safety',
    logo: Shield,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50'
  },
  {
    name: 'ISO 22000',
    description: 'Food Safety Management Systems international standard',
    logo: Award,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50'
  },
  {
    name: 'BRC',
    description: 'British Retail Consortium Global Standard for Food Safety',
    logo: CheckCircle,
    color: 'text-red-600',
    bgColor: 'bg-red-50'
  },
  {
    name: 'Organic EU',
    description: 'European Union organic farming certification',
    logo: Award,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50'
  },
  {
    name: 'Rainforest Alliance',
    description: 'Sustainable agriculture and environmental protection',
    logo: Shield,
    color: 'text-green-700',
    bgColor: 'bg-green-50'
  }
];

const qualityFeatures = [
  'Third-party audited facilities',
  'Real-time temperature monitoring',
  'Traceability from farm to port',
  'Pre-shipment quality inspections',
  'Cold-chain documentation',
  'Pest management protocols'
];

export const CertificationsSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-emerald-600 font-semibold mb-2"
          >
            Quality Assurance
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            International Certifications
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Meeting global food safety and quality standards with comprehensive certification portfolio
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Certifications Grid */}
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`${cert.bgColor} rounded-xl p-6 hover:shadow-lg transition-shadow`}
                >
                  <div className={`inline-flex p-3 ${cert.bgColor} rounded-lg mb-4`}>
                    <cert.logo className={`w-8 h-8 ${cert.color}`} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{cert.name}</h3>
                  <p className="text-gray-600 text-sm">{cert.description}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-8 text-center"
            >
              <Link
                to="/certifications"
                className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-semibold"
              >
                <Download className="w-5 h-5 mr-2" />
                Download All Certificates
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </motion.div>
          </div>

          {/* Quality Features */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Quality Control Process</h3>
            
            <div className="space-y-4 mb-8">
              {qualityFeatures.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center"
                >
                  <CheckCircle className="w-5 h-5 text-emerald-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-3">Quality Guarantee</h4>
              <p className="text-gray-600 text-sm mb-4">
                Our comprehensive quality management system ensures every shipment meets 
                international standards. We provide detailed quality certificates with each order.
              </p>
              <div className="flex items-center text-sm text-emerald-600 font-medium">
                <Award className="w-4 h-4 mr-2" />
                99.8% Quality Acceptance Rate
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};