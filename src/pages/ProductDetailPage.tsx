import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Calendar, MapPin, Package, Truck, Shield, Download, 
  MessageCircle, Star, ChevronLeft, ChevronRight, CheckCircle,
  Thermometer, Clock, Scale, Award, FileText, Phone
} from 'lucide-react';

// Mock product data - in real app this would come from API/CMS
const productData = {
  'fresh-pomegranate': {
    id: 1,
    name: 'Fresh Pomegranate',
    variety: 'Wonderful',
    category: 'fruits',
    images: [
      'https://images.pexels.com/photos/5946067/pexels-photo-5946067.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/4397922/pexels-photo-4397922.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/5946070/pexels-photo-5946070.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    season: 'October - February',
    origin: 'Iran, Fars Province',
    description: 'Premium Wonderful variety pomegranates with deep red arils and exceptional sweetness. Grown in the fertile valleys of Fars Province using sustainable farming practices.',
    specifications: {
      size: '8-12cm diameter',
      weight: '350-450g per fruit',
      brixLevel: '16-18°',
      shelfLife: '2-3 months at 2-5°C',
      packaging: ['4kg carton boxes', '10kg wooden boxes', 'Custom packaging available'],
      moq: '1 container (20-22 tons)',
      leadTime: '7-14 days',
      shippingTemp: '2-5°C',
      incoterms: ['FOB', 'CIF', 'EXW'],
    },
    certifications: ['GLOBALG.A.P', 'HACCP', 'ISO 22000', 'Organic EU'],
    destinations: ['UAE', 'Germany', 'Netherlands', 'Russia', 'India', 'Bangladesh'],
    nutritionalInfo: {
      calories: '83 per 100g',
      vitamin: 'High in Vitamin C, K',
      antioxidants: 'Rich in polyphenols',
      fiber: '4g per 100g'
    },
    qualityFeatures: [
      'Hand-picked at optimal ripeness',
      'Pre-cooling within 24 hours',
      'Quality inspection at multiple stages',
      'Temperature-controlled transportation',
      'Traceability from farm to port',
      'Pest-free certification'
    ]
  },
  'fresh-kiwi': {
    id: 2,
    name: 'Fresh Kiwi',
    variety: 'Hayward',
    category: 'fruits',
    images: [
      'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/568471/pexels-photo-568471.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    season: 'November - May',
    origin: 'Iran, Gilan Province',
    description: 'Premium Hayward variety kiwi fruits with optimal Brix levels and extended shelf life. Cultivated in the ideal climate conditions of Gilan Province.',
    specifications: {
      size: '70-90mm length',
      weight: '80-120g per fruit',
      brixLevel: '14-16°',
      shelfLife: '6-8 months at 0°C',
      packaging: ['3kg tray packs', '7kg cartons', 'Single layer trays'],
      moq: '1 container (18-20 tons)',
      leadTime: '10-15 days',
      shippingTemp: '0-1°C',
      incoterms: ['FOB', 'CIF', 'EXW'],
    },
    certifications: ['GLOBALG.A.P', 'HACCP', 'BRC', 'Rainforest Alliance'],
    destinations: ['UAE', 'Turkey', 'Germany', 'Netherlands', 'Saudi Arabia'],
    nutritionalInfo: {
      calories: '61 per 100g',
      vitamin: 'Extremely high in Vitamin C',
      potassium: '312mg per 100g',
      fiber: '3g per 100g'
    },
    qualityFeatures: [
      'Optimal harvest timing',
      'Careful handling to prevent bruising',
      'Controlled atmosphere storage',
      'Regular quality monitoring',
      'Ethylene management',
      'Size uniformity sorting'
    ]
  }
};

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('specifications');

  const product = slug ? productData[slug as keyof typeof productData] : null;

  if (!product) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link to="/products" className="text-emerald-600 hover:text-emerald-700">
            ← Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-gray-500 hover:text-emerald-600">Home</Link>
            <span className="text-gray-400">/</span>
            <Link to="/products" className="text-gray-500 hover:text-emerald-600">Products</Link>
            <span className="text-gray-400">/</span>
            <Link to={`/products?category=${product.category}`} className="text-gray-500 hover:text-emerald-600 capitalize">
              {product.category}
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-emerald-600 mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Products
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Main Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 mb-4 group">
              <img
                src={product.images[currentImageIndex]}
                alt={`${product.name} - Image ${currentImageIndex + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="flex space-x-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-1 aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      index === currentImageIndex 
                        ? 'border-emerald-600 ring-2 ring-emerald-200' 
                        : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6"
          >
            {/* Product Header */}
            <div>
              <div className="flex items-center mb-2">
                <span className="bg-emerald-100 text-emerald-600 text-sm font-semibold px-3 py-1 rounded-full">
                  {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                </span>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-xl text-emerald-600 font-semibold mb-4">Variety: {product.variety}</p>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Key Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <Calendar className="w-5 h-5 text-emerald-600 mr-2" />
                  <span className="font-semibold">Season</span>
                </div>
                <p className="text-gray-700">{product.season}</p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <MapPin className="w-5 h-5 text-emerald-600 mr-2" />
                  <span className="font-semibold">Origin</span>
                </div>
                <p className="text-gray-700">{product.origin}</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <Package className="w-5 h-5 text-emerald-600 mr-2" />
                  <span className="font-semibold">MOQ</span>
                </div>
                <p className="text-gray-700">{product.specifications.moq}</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <Truck className="w-5 h-5 text-emerald-600 mr-2" />
                  <span className="font-semibold">Lead Time</span>
                </div>
                <p className="text-gray-700">{product.specifications.leadTime}</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/rfq"
                  className="flex-1 bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold text-center"
                >
                  Request Quote
                </Link>
                <button className="flex-1 border border-emerald-600 text-emerald-600 px-6 py-3 rounded-lg hover:bg-emerald-50 transition-colors font-semibold">
                  Request Sample
                </button>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center">
                  <Download className="w-5 h-5 mr-2" />
                  Download Spec Sheet
                </button>
                <button className="flex-1 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp
                </button>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Certifications</h3>
              <div className="flex flex-wrap gap-2">
                {product.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="flex items-center bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    <Shield className="w-4 h-4 mr-1" />
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Detailed Information Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16"
        >
          {/* Tab Navigation */}
          <div className="border-b border-gray-200 mb-8">
            <nav className="flex space-x-8">
              {[
                { id: 'specifications', label: 'Specifications', icon: FileText },
                { id: 'quality', label: 'Quality Features', icon: Award },
                { id: 'nutrition', label: 'Nutritional Info', icon: Scale },
                { id: 'destinations', label: 'Export Destinations', icon: MapPin }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center ${
                    activeTab === tab.id
                      ? 'border-emerald-600 text-emerald-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="w-4 h-4 mr-2" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="bg-gray-50 rounded-2xl p-8">
            {activeTab === 'specifications' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Physical Specifications</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Size:</span>
                      <span className="font-medium">{product.specifications.size}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Weight:</span>
                      <span className="font-medium">{product.specifications.weight}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Brix Level:</span>
                      <span className="font-medium">{product.specifications.brixLevel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Shelf Life:</span>
                      <span className="font-medium">{product.specifications.shelfLife}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Commercial Terms</h4>
                  <div className="space-y-3">
                    <div>
                      <span className="text-gray-600 block mb-1">Packaging Options:</span>
                      <ul className="space-y-1">
                        {product.specifications.packaging.map((pack, index) => (
                          <li key={index} className="text-sm font-medium flex items-center">
                            <CheckCircle className="w-4 h-4 text-emerald-600 mr-2" />
                            {pack}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <span className="text-gray-600 block mb-1">Available Incoterms:</span>
                      <div className="flex space-x-2">
                        {product.specifications.incoterms.map((term) => (
                          <span key={term} className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-sm font-medium">
                            {term}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'quality' && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-6">Quality Assurance Features</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.qualityFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-emerald-600 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'nutrition' && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-6">Nutritional Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Object.entries(product.nutritionalInfo).map(([key, value]) => (
                    <div key={key} className="bg-white rounded-lg p-4">
                      <h5 className="font-semibold text-gray-900 mb-2 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </h5>
                      <p className="text-emerald-600 font-medium">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'destinations' && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-6">Main Export Destinations</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {product.destinations.map((destination) => (
                    <div key={destination} className="bg-white rounded-lg p-4 text-center">
                      <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <MapPin className="w-4 h-4 text-emerald-600" />
                      </div>
                      <span className="text-gray-900 font-medium">{destination}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-16 bg-gradient-to-r from-emerald-600 to-blue-600 rounded-2xl p-8 text-white text-center"
        >
          <h3 className="text-2xl font-bold mb-4">Interested in This Product?</h3>
          <p className="text-emerald-100 mb-6 max-w-2xl mx-auto">
            Get detailed specifications, pricing, and availability information from our export specialists.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Link
              to="/rfq"
              className="bg-white text-emerald-600 px-6 py-3 rounded-lg hover:shadow-lg transition-all font-semibold"
            >
              Get Quote Now
            </Link>
            <button className="border-2 border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-emerald-600 transition-all font-semibold flex items-center justify-center">
              <Phone className="w-5 h-5 mr-2" />
              Call Export Team
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};