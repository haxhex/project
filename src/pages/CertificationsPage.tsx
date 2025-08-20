import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, Award, CheckCircle, Download, Search, Filter, 
  Calendar, FileText, Globe, Truck, Leaf, Star
} from 'lucide-react';

const certifications = [
  {
    id: 1,
    name: 'GLOBALG.A.P',
    category: 'Food Safety',
    description: 'Good Agricultural Practices certification ensuring sustainable farming and food safety from farm to fork.',
    issuer: 'GLOBALG.A.P c/o FoodPLUS GmbH',
    validUntil: '2025-03-15',
    scope: 'Fresh fruits and vegetables production',
    benefits: [
      'International recognition',
      'Access to major retail chains',
      'Sustainable farming practices',
      'Risk management',
      'Market differentiation'
    ],
    icon: Shield,
    color: 'emerald',
    downloadUrl: '/certificates/globalgap-certificate.pdf'
  },
  {
    id: 2,
    name: 'HACCP',
    category: 'Food Safety',
    description: 'Hazard Analysis and Critical Control Points system ensuring food safety in production and processing.',
    issuer: 'Iran National Standards Organization',
    validUntil: '2024-12-20',
    scope: 'Processing and packaging facility',
    benefits: [
      'Systematic food safety approach',
      'Prevention of foodborne illnesses',
      'Legal compliance',
      'Customer confidence',
      'Operational efficiency'
    ],
    icon: Shield,
    color: 'blue',
    downloadUrl: '/certificates/haccp-certificate.pdf'
  },
  {
    id: 3,
    name: 'ISO 22000',
    category: 'Food Safety',
    description: 'International standard for Food Safety Management Systems combining HACCP with prerequisite programs.',
    issuer: 'TÜV AUSTRIA',
    validUntil: '2025-06-30',
    scope: 'Food safety management system',
    benefits: [
      'Internationally recognized standard',
      'Comprehensive risk management',
      'Continuous improvement',
      'Stakeholder confidence',
      'Global market access'
    ],
    icon: Award,
    color: 'purple',
    downloadUrl: '/certificates/iso22000-certificate.pdf'
  },
  {
    id: 4,
    name: 'BRC Global Standard',
    category: 'Food Safety',
    description: 'British Retail Consortium Global Standard for Food Safety ensuring product safety and quality.',
    issuer: 'SGS United Kingdom Ltd',
    validUntil: '2024-11-15',
    scope: 'Food manufacturing and packaging',
    benefits: [
      'Retailer acceptance',
      'Brand protection',
      'Operational excellence',
      'Legal compliance',
      'Cost savings'
    ],
    icon: Star,
    color: 'red',
    downloadUrl: '/certificates/brc-certificate.pdf'
  },
  {
    id: 5,
    name: 'Organic EU',
    category: 'Organic',
    description: 'European Union organic farming certification ensuring adherence to organic production standards.',
    issuer: 'Control Union Iran',
    validUntil: '2025-01-10',
    scope: 'Organic fruits and vegetables',
    benefits: [
      'Premium market positioning',
      'Environmental sustainability',
      'Consumer health focus',
      'Higher profit margins',
      'EU market access'
    ],
    icon: Leaf,
    color: 'green',
    downloadUrl: '/certificates/organic-eu-certificate.pdf'
  },
  {
    id: 6,
    name: 'Rainforest Alliance',
    category: 'Sustainability',
    description: 'Certification promoting sustainable agriculture and environmental protection.',
    issuer: 'Rainforest Alliance',
    validUntil: '2025-05-20',
    scope: 'Sustainable farming practices',
    benefits: [
      'Environmental conservation',
      'Social responsibility',
      'Biodiversity protection',
      'Climate action',
      'Farmer well-being'
    ],
    icon: Globe,
    color: 'emerald',
    downloadUrl: '/certificates/rainforest-alliance-certificate.pdf'
  },
  {
    id: 7,
    name: 'Fair Trade',
    category: 'Social',
    description: 'Fair Trade certification ensuring fair prices and working conditions for farmers and workers.',
    issuer: 'FLO-CERT',
    validUntil: '2024-09-30',
    scope: 'Social and economic development',
    benefits: [
      'Fair prices for producers',
      'Community development',
      'Social premium',
      'Consumer trust',
      'Sustainable livelihoods'
    ],
    icon: Award,
    color: 'yellow',
    downloadUrl: '/certificates/fairtrade-certificate.pdf'
  },
  {
    id: 8,
    name: 'Kosher Certification',
    category: 'Religious',
    description: 'Kosher certification ensuring products meet Jewish dietary laws and requirements.',
    issuer: 'OU Kosher',
    validUntil: '2025-02-28',
    scope: 'Food production and processing',
    benefits: [
      'Jewish market access',
      'Quality assurance',
      'Broader consumer appeal',
      'Export opportunities',
      'Religious compliance'
    ],
    icon: CheckCircle,
    color: 'indigo',
    downloadUrl: '/certificates/kosher-certificate.pdf'
  }
];

const categories = ['All', 'Food Safety', 'Organic', 'Sustainability', 'Social', 'Religious'];

const colorMap = {
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  blue: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  purple: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  red: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
  green: { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
  yellow: { bg: 'bg-yellow-50', text: 'text-yellow-700', border: 'border-yellow-200' },
  indigo: { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
};

export const CertificationsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCert, setSelectedCert] = useState<typeof certifications[0] | null>(null);

  const filteredCertifications = certifications.filter(cert => {
    const matchesSearch = cert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || cert.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const isExpiringSoon = (date: string) => {
    const expiryDate = new Date(date);
    const today = new Date();
    const sixMonthsFromNow = new Date(today.getFullYear(), today.getMonth() + 6, today.getDate());
    return expiryDate <= sixMonthsFromNow;
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-emerald-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold mb-4">Quality Certifications</h1>
            <p className="text-xl max-w-3xl mx-auto mb-8">
              Comprehensive certification portfolio ensuring the highest standards of quality, 
              safety, and sustainability in all our products and processes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-emerald-600 px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all">
                Download All Certificates
              </button>
              <button className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-emerald-600 transition-all">
                Quality Assurance Process
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex flex-col lg:flex-row lg:items-center gap-6">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search certifications..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selectedCategory === category
                        ? 'bg-emerald-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredCertifications.map((cert, index) => {
            const colors = colorMap[cert.color as keyof typeof colorMap];
            
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer"
                onClick={() => setSelectedCert(cert)}
              >
                <div className={`${colors.bg} p-6 border-b ${colors.border}`}>
                  <div className="flex items-center justify-between mb-4">
                    <cert.icon className={`w-8 h-8 ${colors.text}`} />
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colors.bg} ${colors.text}`}>
                      {cert.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">
                    {cert.name}
                  </h3>
                </div>

                <div className="p-6">
                  <p className="text-gray-600 mb-4 line-clamp-3">{cert.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <FileText className="w-4 h-4 mr-2" />
                      <span>Issued by: {cert.issuer}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>Valid until: {cert.validUntil}</span>
                      {isExpiringSoon(cert.validUntil) && (
                        <span className="ml-2 px-2 py-1 bg-yellow-100 text-yellow-600 text-xs rounded-full">
                          Renewing
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCert(cert);
                      }}
                      className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm"
                    >
                      View Details
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        // Handle download
                      }}
                      className="flex items-center text-gray-600 hover:text-gray-700 text-sm"
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Certification Overview</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">{certifications.length}</div>
              <div className="text-gray-600">Total Certifications</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {certifications.filter(c => c.category === 'Food Safety').length}
              </div>
              <div className="text-gray-600">Food Safety</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {certifications.filter(c => c.category === 'Organic' || c.category === 'Sustainability').length}
              </div>
              <div className="text-gray-600">Sustainability</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">100%</div>
              <div className="text-gray-600">Compliance Rate</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Certificate Detail Modal */}
      {selectedCert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedCert(null)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedCert.name}</h2>
                  <p className="text-emerald-600 font-semibold">{selectedCert.category} Certification</p>
                </div>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Certificate Details</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-gray-600 text-sm">Description</label>
                      <p className="text-gray-900">{selectedCert.description}</p>
                    </div>
                    <div>
                      <label className="text-gray-600 text-sm">Issuing Authority</label>
                      <p className="text-gray-900">{selectedCert.issuer}</p>
                    </div>
                    <div>
                      <label className="text-gray-600 text-sm">Scope</label>
                      <p className="text-gray-900">{selectedCert.scope}</p>
                    </div>
                    <div>
                      <label className="text-gray-600 text-sm">Valid Until</label>
                      <p className="text-gray-900">{selectedCert.validUntil}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Key Benefits</h3>
                  <div className="space-y-3">
                    {selectedCert.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-emerald-600 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-center">
                <button className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold flex items-center">
                  <Download className="w-5 h-5 mr-2" />
                  Download Certificate
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};