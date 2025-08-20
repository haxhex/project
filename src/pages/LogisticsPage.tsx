import React from 'react';
import { motion } from 'framer-motion';
import { 
  Truck, Ship, Plane, Package, Thermometer, Clock, 
  MapPin, Shield, CheckCircle, AlertTriangle, Globe, 
  FileText, Calculator, Phone, MessageCircle
} from 'lucide-react';

const shippingMethods = [
  {
    icon: Ship,
    name: 'Sea Freight',
    duration: '15-35 days',
    costLevel: 'Lowest',
    description: 'Most economical for large volumes with controlled temperature containers.',
    features: [
      'Refrigerated containers (Reefer)',
      'Temperature monitoring',
      'Container sizes: 20ft/40ft',
      'Door-to-door service',
      'Insurance coverage'
    ],
    bestFor: 'Large volume orders, non-urgent deliveries'
  },
  {
    icon: Plane,
    name: 'Air Freight',
    duration: '3-7 days',
    costLevel: 'Highest',
    description: 'Fastest option for urgent orders and perishable goods.',
    features: [
      'Temperature-controlled cargo holds',
      'Priority handling',
      'Express clearance',
      'Real-time tracking',
      'Minimal handling'
    ],
    bestFor: 'Urgent orders, high-value products, samples'
  },
  {
    icon: Truck,
    name: 'Land Transport',
    duration: '5-15 days',
    costLevel: 'Medium',
    description: 'Ideal for regional deliveries with flexible routing options.',
    features: [
      'Refrigerated trucks',
      'Direct delivery',
      'Flexible scheduling',
      'Cost-effective for region',
      'Real-time GPS tracking'
    ],
    bestFor: 'Regional markets, Turkey, Central Asia'
  }
];

const incoterms = [
  {
    code: 'FOB',
    name: 'Free On Board',
    description: 'Seller delivers goods on board ship at port of shipment.',
    sellerResponsibilities: [
      'Loading costs',
      'Export customs clearance',
      'Export documentation',
      'Transport to port of origin'
    ],
    buyerResponsibilities: [
      'Main carriage costs',
      'Import customs clearance',
      'Import documentation',
      'Transport from destination port'
    ]
  },
  {
    code: 'CIF',
    name: 'Cost, Insurance & Freight',
    description: 'Seller pays costs and freight to destination port, including insurance.',
    sellerResponsibilities: [
      'Loading costs',
      'Main carriage costs',
      'Marine insurance',
      'Export customs clearance'
    ],
    buyerResponsibilities: [
      'Import customs clearance',
      'Import duties and taxes',
      'Unloading costs',
      'Transport from destination port'
    ]
  },
  {
    code: 'EXW',
    name: 'Ex Works',
    description: 'Seller makes goods available at their premises.',
    sellerResponsibilities: [
      'Making goods available',
      'Packaging',
      'Labeling',
      'Loading assistance (if requested)'
    ],
    buyerResponsibilities: [
      'All transport costs',
      'Export/import clearance',
      'All documentation',
      'Insurance coverage'
    ]
  }
];

const packagingOptions = [
  {
    name: 'Standard Cartons',
    image: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Corrugated boxes with product-specific sizing and ventilation.',
    sizes: ['4kg', '5kg', '10kg', '18kg'],
    features: ['Recyclable material', 'Moisture resistant', 'Stackable design', 'Custom branding available']
  },
  {
    name: 'Wooden Crates',
    image: 'https://images.pexels.com/photos/6194118/pexels-photo-6194118.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Premium wooden packaging for delicate fruits requiring extra protection.',
    sizes: ['5kg', '10kg', '15kg'],
    features: ['Maximum protection', 'Ventilation slots', 'Heat treated (ISPM 15)', 'Reusable']
  },
  {
    name: 'Plastic Crates',
    image: 'https://images.pexels.com/photos/4356114/pexels-photo-4356114.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Durable plastic crates for multiple use and easy cleaning.',
    sizes: ['10kg', '15kg', '20kg'],
    features: ['Reusable', 'Easy to clean', 'Stackable', 'Chemical resistant']
  }
];

const temperatureRanges = [
  { product: 'Pomegranate', temp: '2-5°C', humidity: '90-95%' },
  { product: 'Kiwi', temp: '0-1°C', humidity: '90-95%' },
  { product: 'Apple', temp: '0-4°C', humidity: '90-95%' },
  { product: 'Orange', temp: '3-8°C', humidity: '85-90%' },
  { product: 'Onion', temp: '0-1°C', humidity: '65-70%' },
  { product: 'Potato', temp: '4-6°C', humidity: '85-90%' }
];

export const LogisticsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold mb-4">Logistics & Shipping</h1>
            <p className="text-xl max-w-3xl mx-auto mb-8">
              Professional cold-chain logistics ensuring your products reach destination 
              in perfect condition with complete documentation and tracking.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all flex items-center">
                <Calculator className="w-5 h-5 mr-2" />
                Calculate Shipping Cost
              </button>
              <button className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all flex items-center">
                <Phone className="w-5 h-5 mr-2" />
                Talk to Logistics Expert
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Shipping Methods */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Shipping Methods</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the most suitable shipping method based on your timeline and budget requirements
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {shippingMethods.map((method, index) => (
              <motion.div
                key={method.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full mb-4">
                    <method.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{method.name}</h3>
                  <div className="flex justify-center space-x-4 text-sm">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 text-gray-500 mr-1" />
                      <span className="text-gray-600">{method.duration}</span>
                    </div>
                    <div className="flex items-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        method.costLevel === 'Lowest' ? 'bg-green-100 text-green-700' :
                        method.costLevel === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {method.costLevel} Cost
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">{method.description}</p>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Key Features</h4>
                  <ul className="space-y-2">
                    {method.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-emerald-600 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h5 className="font-semibold text-gray-900 mb-2">Best For:</h5>
                  <p className="text-sm text-gray-600">{method.bestFor}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Temperature Control */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full mb-4">
                <Thermometer className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Temperature Control</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Precise temperature and humidity control throughout the supply chain
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {temperatureRanges.map((item, index) => (
                <motion.div
                  key={item.product}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-gradient-to-br from-blue-50 to-emerald-50 rounded-xl p-6"
                >
                  <h3 className="font-bold text-gray-900 mb-3">{item.product}</h3>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm">
                      <Thermometer className="w-4 h-4 text-blue-600 mr-2" />
                      <span className="text-gray-600">Temperature: </span>
                      <span className="font-semibold text-blue-600 ml-1">{item.temp}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-4 h-4 bg-emerald-600 rounded-full mr-2"></div>
                      <span className="text-gray-600">Humidity: </span>
                      <span className="font-semibold text-emerald-600 ml-1">{item.humidity}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Cold Chain Monitoring</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  {[
                    'Real-time temperature sensors',
                    'GPS tracking throughout journey',
                    'Automated alerts for deviations',
                    'Detailed temperature logs'
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-emerald-600 mr-3" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  {[
                    'Backup cooling systems',
                    '24/7 monitoring center',
                    'Immediate response protocols',
                    'Complete documentation trail'
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-emerald-600 mr-3" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Packaging Options */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Packaging Options</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional packaging solutions designed to protect your products and optimize logistics
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {packagingOptions.map((option, index) => (
              <motion.div
                key={option.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <img
                  src={option.image}
                  alt={option.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{option.name}</h3>
                  <p className="text-gray-600 mb-4">{option.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Available Sizes</h4>
                    <div className="flex flex-wrap gap-2">
                      {option.sizes.map((size) => (
                        <span key={size} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
                          {size}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Features</h4>
                    <ul className="space-y-1">
                      {option.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-emerald-600 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Incoterms */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Available Incoterms</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Clear definition of responsibilities and costs for international trade
            </p>
          </div>

          <div className="space-y-8">
            {incoterms.map((term, index) => (
              <motion.div
                key={term.code}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white rounded-2xl shadow-lg p-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold text-emerald-600 mb-2">{term.code}</h3>
                    <h4 className="text-xl font-semibold text-gray-900 mb-4">{term.name}</h4>
                    <p className="text-gray-600">{term.description}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Seller Responsibilities</h4>
                    <ul className="space-y-2">
                      {term.sellerResponsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-emerald-600 mr-2 flex-shrink-0" />
                          {resp}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Buyer Responsibilities</h4>
                    <ul className="space-y-2">
                      {term.buyerResponsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <AlertTriangle className="w-4 h-4 text-yellow-600 mr-2 flex-shrink-0" />
                          {resp}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Documentation & Process */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="bg-gradient-to-r from-emerald-600 to-blue-600 rounded-2xl p-8 text-white">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Export Process & Documentation</h2>
              <p className="text-xl max-w-3xl mx-auto">
                Complete documentation package and streamlined process for hassle-free imports
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  step: '1',
                  title: 'Order Confirmation',
                  description: 'Contract signing and payment terms agreement'
                },
                {
                  step: '2',
                  title: 'Quality Control',
                  description: 'Pre-shipment inspection and quality certificates'
                },
                {
                  step: '3',
                  title: 'Documentation',
                  description: 'Export permits, certificates, and shipping documents'
                },
                {
                  step: '4',
                  title: 'Shipping & Tracking',
                  description: 'Container loading and real-time tracking'
                }
              ].map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-white text-emerald-600 rounded-full flex items-center justify-center font-bold text-lg mb-4 mx-auto">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-emerald-100">{step.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">Required Documents</h3>
                <ul className="space-y-2">
                  {[
                    'Commercial Invoice',
                    'Packing List',
                    'Bill of Lading / Air Waybill',
                    'Certificate of Origin',
                    'Phytosanitary Certificate',
                    'Quality Certificates',
                    'Insurance Certificate',
                    'Export License (if required)'
                  ].map((doc, idx) => (
                    <li key={idx} className="flex items-center">
                      <FileText className="w-4 h-4 mr-3" />
                      {doc}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">Timeline Guarantee</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Documentation preparation</span>
                    <span className="bg-white/20 px-3 py-1 rounded-full">2-3 days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Quality inspection</span>
                    <span className="bg-white/20 px-3 py-1 rounded-full">1-2 days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Container loading</span>
                    <span className="bg-white/20 px-3 py-1 rounded-full">1 day</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Document dispatch</span>
                    <span className="bg-white/20 px-3 py-1 rounded-full">Same day</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Contact Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Need Logistics Support?</h3>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Our logistics experts are available 24/7 to help you choose the best shipping solution 
              and handle all documentation requirements.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold flex items-center justify-center">
                <Phone className="w-5 h-5 mr-2" />
                Call Logistics Team
              </button>
              <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center justify-center">
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Support
              </button>
              <button className="border border-emerald-600 text-emerald-600 px-6 py-3 rounded-lg hover:bg-emerald-50 transition-colors font-semibold flex items-center justify-center">
                <Calculator className="w-5 h-5 mr-2" />
                Calculate Shipping Cost
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};