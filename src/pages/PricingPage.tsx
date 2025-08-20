import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, TrendingUp, Download, AlertCircle, Info,
  ChevronDown, ChevronUp, DollarSign, Package, Truck,
  Globe, Clock, BarChart3, ArrowRight
} from 'lucide-react';

interface PricingData {
  product: string;
  category: string;
  season: string;
  peakMonths: number[];
  availableMonths: number[];
  priceRange: {
    grade_a: string;
    grade_b: string;
    processing: string;
  };
  packaging: string[];
  moq: string;
  leadTime: string;
  destinations: string[];
  notes: string;
}

const pricingData: PricingData[] = [
  {
    product: 'Fresh Pomegranate',
    category: 'Fruits',
    season: 'Oct - Feb',
    peakMonths: [11, 12, 1],
    availableMonths: [10, 11, 12, 1, 2],
    priceRange: {
      grade_a: '$1.20 - 1.50',
      grade_b: '$0.90 - 1.20',
      processing: '$0.60 - 0.80'
    },
    packaging: ['4kg cartons', '10kg wooden boxes', '5kg plastic crates'],
    moq: '1 container (20-22 tons)',
    leadTime: '7-14 days',
    destinations: ['UAE', 'Germany', 'Russia', 'India', 'Bangladesh'],
    notes: 'Prices subject to quality inspection. Peak season offers best pricing and availability.'
  },
  {
    product: 'Fresh Kiwi',
    category: 'Fruits',
    season: 'Nov - May',
    peakMonths: [1, 2, 3],
    availableMonths: [11, 12, 1, 2, 3, 4, 5],
    priceRange: {
      grade_a: '$1.80 - 2.20',
      grade_b: '$1.40 - 1.80',
      processing: '$0.90 - 1.20'
    },
    packaging: ['3kg tray packs', '7kg cartons', '10kg cartons'],
    moq: '1 container (18-20 tons)',
    leadTime: '10-15 days',
    destinations: ['UAE', 'Turkey', 'Germany', 'Netherlands', 'Saudi Arabia'],
    notes: 'Long storage capability. Controlled atmosphere storage extends availability.'
  },
  {
    product: 'Fresh Apples',
    category: 'Fruits',
    season: 'Sep - Mar',
    peakMonths: [10, 11, 12],
    availableMonths: [9, 10, 11, 12, 1, 2, 3],
    priceRange: {
      grade_a: '$0.80 - 1.20',
      grade_b: '$0.60 - 0.90',
      processing: '$0.40 - 0.60'
    },
    packaging: ['18kg cartons', '20kg cartons', '10kg bags'],
    moq: '1 container (20-22 tons)',
    leadTime: '7-14 days',
    destinations: ['UAE', 'Iraq', 'Afghanistan', 'Bangladesh', 'Pakistan'],
    notes: 'Red Delicious and Granny Smith varieties available. Cold storage extends season.'
  },
  {
    product: 'Fresh Onions',
    category: 'Vegetables',
    season: 'Year-round',
    peakMonths: [4, 5, 6, 7, 8, 9],
    availableMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    priceRange: {
      grade_a: '$0.25 - 0.45',
      grade_b: '$0.20 - 0.35',
      processing: '$0.15 - 0.25'
    },
    packaging: ['25kg mesh bags', '50kg mesh bags', '20kg cartons'],
    moq: '1 container (26-28 tons)',
    leadTime: '5-10 days',
    destinations: ['UAE', 'Malaysia', 'Singapore', 'Sri Lanka', 'Maldives'],
    notes: 'Yellow and red varieties. Excellent storage life. Competitive year-round pricing.'
  },
  {
    product: 'Fresh Potatoes',
    category: 'Vegetables',
    season: 'Mar - Aug',
    peakMonths: [4, 5, 6, 7],
    availableMonths: [3, 4, 5, 6, 7, 8],
    priceRange: {
      grade_a: '$0.30 - 0.50',
      grade_b: '$0.25 - 0.40',
      processing: '$0.20 - 0.30'
    },
    packaging: ['25kg bags', '50kg bags', '10kg cartons'],
    moq: '1 container (25-27 tons)',
    leadTime: '5-10 days',
    destinations: ['UAE', 'Oman', 'Qatar', 'Kuwait', 'Bahrain'],
    notes: 'Agria and Marfona varieties. Suitable for fresh consumption and processing.'
  },
  {
    product: 'Dried Apricots',
    category: 'Dried Fruits',
    season: 'Year-round',
    peakMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    availableMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    priceRange: {
      grade_a: '$3.50 - 4.20',
      grade_b: '$2.80 - 3.50',
      processing: '$2.20 - 2.80'
    },
    packaging: ['5kg cartons', '12.5kg cartons', '10kg bags'],
    moq: '500kg minimum per variety',
    leadTime: '3-7 days',
    destinations: ['UAE', 'Germany', 'USA', 'Canada', 'Australia'],
    notes: 'Sun-dried and sulfured varieties available. Long shelf life. Premium quality.'
  }
];

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const priceFactors = [
  {
    icon: Calendar,
    title: 'Seasonality',
    description: 'Peak season pricing is typically 10-20% lower due to higher supply',
    color: 'text-emerald-600'
  },
  {
    icon: Package,
    title: 'Quality Grade',
    description: 'Premium grades command 20-40% price premiums over standard grades',
    color: 'text-blue-600'
  },
  {
    icon: Truck,
    title: 'Order Volume',
    description: 'Larger orders receive volume discounts, MOQ ensures competitive pricing',
    color: 'text-purple-600'
  },
  {
    icon: Globe,
    title: 'Destination',
    description: 'Shipping costs and market demand vary by destination country',
    color: 'text-red-600'
  }
];

export const PricingPage: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<PricingData | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth() + 1);

  const categories = ['All', 'Fruits', 'Vegetables', 'Dried Fruits'];
  const filteredProducts = pricingData.filter(product => 
    selectedCategory === 'All' || product.category === selectedCategory
  );

  const isInSeason = (product: PricingData) => {
    return product.availableMonths.includes(currentMonth);
  };

  const isPeakSeason = (product: PricingData) => {
    return product.peakMonths.includes(currentMonth);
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
            <h1 className="text-5xl font-bold mb-4">Pricing & Seasonality</h1>
            <p className="text-xl max-w-3xl mx-auto mb-8">
              Transparent pricing guide with seasonal availability calendar. 
              Plan your imports with confidence using our comprehensive market data.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Real-time Seasonal Data
              </div>
              <div className="flex items-center">
                <TrendingUp className="w-5 h-5 mr-2" />
                Market-based Pricing
              </div>
              <div className="flex items-center">
                <DollarSign className="w-5 h-5 mr-2" />
                All-inclusive Quotes
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Important Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
            <div className="flex items-start">
              <AlertCircle className="w-6 h-6 text-amber-600 mr-4 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-amber-900 mb-2">Pricing Disclaimer</h3>
                <p className="text-amber-800 text-sm leading-relaxed">
                  The prices shown are indicative ranges based on current market conditions and historical data. 
                  Final pricing depends on specific requirements including quality grade, quantity, packaging, 
                  destination, and seasonal availability. All prices are FOB Iran and subject to confirmation at time of order.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Price Factors */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Pricing Factors</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding the key factors that influence our pricing structure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {priceFactors.map((factor, index) => (
              <motion.div
                key={factor.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4`}>
                  <factor.icon className={`w-8 h-8 ${factor.color}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{factor.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{factor.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Current Month Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Current Market Status</h3>
              <div className="flex items-center">
                <Clock className="w-5 h-5 text-emerald-600 mr-2" />
                <span className="text-emerald-600 font-semibold">
                  {monthNames[currentMonth - 1]} {new Date().getFullYear()}
                </span>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <select
                value={currentMonth}
                onChange={(e) => setCurrentMonth(parseInt(e.target.value))}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              >
                {monthNames.map((month, index) => (
                  <option key={month} value={index + 1}>
                    {month} 2024
                  </option>
                ))}
              </select>
              
              <div className="flex space-x-4 text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full mr-2"></div>
                  <span className="text-gray-600">Peak Season</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-emerald-300 rounded-full mr-2"></div>
                  <span className="text-gray-600">Available</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-gray-300 rounded-full mr-2"></div>
                  <span className="text-gray-600">Out of Season</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Pricing Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="bg-gradient-to-r from-emerald-600 to-blue-600 p-6 text-white">
            <h2 className="text-2xl font-bold mb-2">Product Pricing & Availability</h2>
            <p className="text-emerald-100">Click on any product for detailed information</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Product</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Season Status</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Grade A Price</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">MOQ</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Lead Time</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredProducts.map((product, index) => (
                  <motion.tr
                    key={product.product}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => setSelectedProduct(product)}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div>
                          <h4 className="font-semibold text-gray-900">{product.product}</h4>
                          <p className="text-sm text-gray-500">{product.category}</p>
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center">
                        <div className={`w-3 h-3 rounded-full mr-2 ${
                          isPeakSeason(product) ? 'bg-emerald-500' :
                          isInSeason(product) ? 'bg-emerald-300' :
                          'bg-gray-300'
                        }`}></div>
                        <span className={`text-sm font-medium ${
                          isPeakSeason(product) ? 'text-emerald-700' :
                          isInSeason(product) ? 'text-emerald-600' :
                          'text-gray-500'
                        }`}>
                          {isPeakSeason(product) ? 'Peak' :
                           isInSeason(product) ? 'Available' :
                           'Off Season'}
                        </span>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 text-center">
                      <span className="font-semibold text-gray-900">
                        {product.priceRange.grade_a}/kg
                      </span>
                    </td>
                    
                    <td className="px-6 py-4 text-center">
                      <span className="text-gray-700">{product.moq}</span>
                    </td>
                    
                    <td className="px-6 py-4 text-center">
                      <span className="text-gray-700">{product.leadTime}</span>
                    </td>
                    
                    <td className="px-6 py-4 text-center">
                      <button className="text-emerald-600 hover:text-emerald-700 font-medium text-sm flex items-center mx-auto">
                        Details
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-emerald-600 text-white px-8 py-4 rounded-lg hover:bg-emerald-700 transition-colors font-semibold flex items-center justify-center">
              <Download className="w-5 h-5 mr-2" />
              Download Price List (PDF)
            </button>
            <button className="border border-emerald-600 text-emerald-600 px-8 py-4 rounded-lg hover:bg-emerald-50 transition-colors font-semibold flex items-center justify-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Request Custom Quote
            </button>
          </div>
        </motion.div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedProduct(null)}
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
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedProduct.product}</h2>
                  <p className="text-emerald-600 font-semibold">{selectedProduct.category}</p>
                </div>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Pricing Details */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Pricing Structure</h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-lg">
                      <span className="font-medium text-gray-700">Grade A (Premium)</span>
                      <span className="font-bold text-emerald-600">{selectedProduct.priceRange.grade_a}/kg</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                      <span className="font-medium text-gray-700">Grade B (Standard)</span>
                      <span className="font-bold text-blue-600">{selectedProduct.priceRange.grade_b}/kg</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium text-gray-700">Processing Grade</span>
                      <span className="font-bold text-gray-600">{selectedProduct.priceRange.processing}/kg</span>
                    </div>
                  </div>

                  <h4 className="font-semibold text-gray-900 mb-3">Available Packaging</h4>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedProduct.packaging.map((pack, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {pack}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Commercial Terms */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Commercial Terms</h3>
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="text-sm text-gray-600">Minimum Order Quantity</label>
                      <p className="font-medium text-gray-900">{selectedProduct.moq}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Lead Time</label>
                      <p className="font-medium text-gray-900">{selectedProduct.leadTime}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Season</label>
                      <p className="font-medium text-gray-900">{selectedProduct.season}</p>
                    </div>
                  </div>

                  <h4 className="font-semibold text-gray-900 mb-3">Main Destinations</h4>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedProduct.destinations.map((dest, index) => (
                      <span key={index} className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm">
                        {dest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Seasonal Calendar */}
              <div className="mt-8 p-6 bg-gray-50 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-4">Availability Calendar</h4>
                <div className="grid grid-cols-12 gap-2">
                  {monthNames.map((month, index) => {
                    const monthNum = index + 1;
                    const isPeak = selectedProduct.peakMonths.includes(monthNum);
                    const isAvailable = selectedProduct.availableMonths.includes(monthNum);
                    
                    return (
                      <div key={month} className="text-center">
                        <div className="text-xs font-medium text-gray-600 mb-1">{month}</div>
                        <div className={`w-8 h-8 rounded mx-auto flex items-center justify-center text-xs font-medium ${
                          isPeak ? 'bg-emerald-500 text-white' :
                          isAvailable ? 'bg-emerald-200 text-emerald-800' :
                          'bg-gray-200 text-gray-500'
                        }`}>
                          {monthNum === currentMonth ? '●' : ''}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Notes */}
              <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="flex items-start">
                  <Info className="w-5 h-5 text-amber-600 mr-2 mt-0.5 flex-shrink-0" />
                  <p className="text-amber-800 text-sm">{selectedProduct.notes}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 flex gap-4 justify-center">
                <button className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold">
                  Request Quote
                </button>
                <button className="border border-emerald-600 text-emerald-600 px-6 py-3 rounded-lg hover:bg-emerald-50 transition-colors font-semibold">
                  Contact Sales
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};