import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, ChevronUp, Search, HelpCircle, 
  Package, Truck, DollarSign, Shield, Globe, Clock
} from 'lucide-react';

interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: string;
}

const faqData: FAQ[] = [
  // Product & Quality
  {
    id: 1,
    question: 'What types of fresh produce do you export?',
    answer: 'We export a comprehensive range of fresh produce including premium fruits (pomegranates, kiwis, apples, oranges), vegetables (onions, potatoes, carrots), dried fruits (apricots, dates), and nuts. All products are carefully selected from certified farms and processed according to international standards.',
    category: 'Products & Quality'
  },
  {
    id: 2,
    question: 'What quality certifications do your products have?',
    answer: 'Our products are certified under multiple international standards including GLOBALG.A.P, HACCP, ISO 22000, BRC Global Standard, EU Organic, and Rainforest Alliance. We also provide product-specific certifications like phytosanitary certificates and certificates of origin.',
    category: 'Products & Quality'
  },
  {
    id: 3,
    question: 'How do you ensure product freshness during export?',
    answer: 'We maintain product freshness through our comprehensive cold-chain system including pre-cooling within 24 hours of harvest, temperature-controlled storage facilities, refrigerated transportation, and real-time temperature monitoring throughout the journey. Each product has specific temperature and humidity requirements that we strictly maintain.',
    category: 'Products & Quality'
  },
  {
    id: 4,
    question: 'Can I request samples before placing a large order?',
    answer: 'Yes, we provide samples for quality evaluation. Sample costs and shipping charges apply, but these are typically deducted from your first commercial order. Samples are sent via express courier and usually arrive within 3-5 days depending on destination.',
    category: 'Products & Quality'
  },

  // Pricing & Orders
  {
    id: 5,
    question: 'What is your minimum order quantity (MOQ)?',
    answer: 'Our MOQ varies by product but generally starts from 1 container (approximately 18-22 tons depending on product). For mixed containers, we can accommodate smaller quantities of individual products. We also offer LCL (Less than Container Load) options for smaller orders with adjusted pricing.',
    category: 'Pricing & Orders'
  },
  {
    id: 6,
    question: 'How are your prices determined?',
    answer: 'Our pricing is based on several factors including product quality grade, quantity ordered, seasonality, destination market, packaging requirements, and current market conditions. We provide competitive pricing with full transparency. Prices are quoted FOB, CIF, or EXW based on your preference.',
    category: 'Pricing & Orders'
  },
  {
    id: 7,
    question: 'Do your prices include packaging and documentation?',
    answer: 'Our quoted prices typically include standard export packaging and basic documentation (commercial invoice, packing list, certificate of origin). Premium packaging, special labeling, or additional certifications may incur extra charges, which are clearly specified in our quotations.',
    category: 'Pricing & Orders'
  },
  {
    id: 8,
    question: 'How long are your price quotations valid?',
    answer: 'Our price quotations are typically valid for 7-10 days due to the volatile nature of fresh produce markets. For seasonal products, we may offer longer validity periods. We always honor confirmed orders at quoted prices regardless of market fluctuations after confirmation.',
    category: 'Pricing & Orders'
  },

  // Shipping & Logistics
  {
    id: 9,
    question: 'What shipping methods do you offer?',
    answer: 'We offer sea freight (most economical, 15-35 days), air freight (fastest, 3-7 days), and land transportation for regional markets (5-15 days). All methods include temperature-controlled transportation with real-time monitoring and complete documentation.',
    category: 'Shipping & Logistics'
  },
  {
    id: 10,
    question: 'Which Incoterms do you work with?',
    answer: 'We work with all major Incoterms including FOB (Free On Board), CIF (Cost, Insurance & Freight), EXW (Ex Works), and DDP (Delivered Duty Paid). We can advise on the most suitable terms based on your experience level and destination requirements.',
    category: 'Shipping & Logistics'
  },
  {
    id: 11,
    question: 'How do you handle damaged or rejected shipments?',
    answer: 'We have comprehensive procedures for handling claims. Pre-shipment quality inspections minimize issues, but if problems occur, we work with independent surveyors for assessment. We carry marine insurance and have established protocols for replacements or compensation based on the specific circumstances.',
    category: 'Shipping & Logistics'
  },
  {
    id: 12,
    question: 'Can you arrange door-to-door delivery?',
    answer: 'Yes, we can arrange complete door-to-door delivery including inland transportation, customs clearance, and final delivery to your facility. This service is available for most major destinations and includes comprehensive insurance coverage.',
    category: 'Shipping & Logistics'
  },

  // Payment & Terms
  {
    id: 13,
    question: 'What payment methods do you accept?',
    answer: 'We accept multiple payment methods including Letter of Credit (LC) - preferred for new customers, Telegraphic Transfer (T/T) with 30-50% advance, Cash Against Documents (CAD), and Documents Against Payment (DP). Payment terms are negotiable based on order size and relationship history.',
    category: 'Payment & Terms'
  },
  {
    id: 14,
    question: 'Do you require advance payment?',
    answer: 'For new customers, we typically require 30-50% advance payment with balance against shipping documents or LC. Established customers may qualify for more flexible terms. We also accept Letters of Credit which provide security for both parties.',
    category: 'Payment & Terms'
  },
  {
    id: 15,
    question: 'What currencies do you accept?',
    answer: 'We primarily work in USD for international transactions, but also accept EUR, AED, and other major currencies based on mutual agreement. Exchange rate fluctuations are typically addressed in our quotation terms.',
    category: 'Payment & Terms'
  },

  // Business & Partnership
  {
    id: 16,
    question: 'Do you work with new importers?',
    answer: 'Yes, we welcome new importers and provide comprehensive support including market guidance, documentation assistance, and flexible MOQs for trial orders. We offer educational resources about import procedures and can recommend reliable local agents in your country.',
    category: 'Business & Partnership'
  },
  {
    id: 17,
    question: 'Can you provide exclusive distribution rights?',
    answer: 'We consider exclusive distribution agreements for serious partners with proven market reach and commitment to volume targets. These arrangements are evaluated based on market potential, partner capabilities, and mutual business objectives. Contact us to discuss specific opportunities.',
    category: 'Business & Partnership'
  },
  {
    id: 18,
    question: 'Do you attend international trade shows?',
    answer: 'Yes, we regularly participate in major international trade shows including Fruit Logistica (Berlin), Asia Fruit Logistica (Hong Kong), Dubai Food Show, and regional exhibitions. These events provide excellent opportunities for face-to-face meetings and product demonstrations.',
    category: 'Business & Partnership'
  },

  // Documentation & Compliance
  {
    id: 19,
    question: 'What documents do you provide with each shipment?',
    answer: 'Standard documents include commercial invoice, packing list, bill of lading/air waybill, certificate of origin, phytosanitary certificate, quality certificates, and insurance certificate. Additional documents like EUR1, GSP certificates, or specific country requirements can be arranged.',
    category: 'Documentation & Compliance'
  },
  {
    id: 20,
    question: 'How do you handle different country import requirements?',
    answer: 'We maintain updated knowledge of import requirements for all our destination markets including permitted products, required treatments, labeling standards, and documentation needs. Our export team coordinates with relevant authorities to ensure full compliance.',
    category: 'Documentation & Compliance'
  }
];

const categories = [
  { name: 'All', icon: HelpCircle, count: faqData.length },
  { name: 'Products & Quality', icon: Package, count: faqData.filter(f => f.category === 'Products & Quality').length },
  { name: 'Pricing & Orders', icon: DollarSign, count: faqData.filter(f => f.category === 'Pricing & Orders').length },
  { name: 'Shipping & Logistics', icon: Truck, count: faqData.filter(f => f.category === 'Shipping & Logistics').length },
  { name: 'Payment & Terms', icon: Shield, count: faqData.filter(f => f.category === 'Payment & Terms').length },
  { name: 'Business & Partnership', icon: Globe, count: faqData.filter(f => f.category === 'Business & Partnership').length },
  { name: 'Documentation & Compliance', icon: Clock, count: faqData.filter(f => f.category === 'Documentation & Compliance').length }
];

export const FAQPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const filteredFAQs = faqData.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFAQ = (id: number) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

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
            <h1 className="text-5xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-xl max-w-3xl mx-auto mb-8">
              Find answers to common questions about our products, services, and export processes. 
              Can't find what you're looking for? Contact our support team.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center">
                <HelpCircle className="w-5 h-5 mr-2" />
                {faqData.length}+ Questions Answered
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                Updated Weekly
              </div>
              <div className="flex items-center">
                <Globe className="w-5 h-5 mr-2" />
                Global Trade Focus
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-4 lg:gap-12">
          {/* Sidebar */}
          <div className="lg:col-span-1 mb-8 lg:mb-0 space-y-8">
            {/* Search */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Search FAQs</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search questions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                />
              </div>
            </motion.div>

            {/* Categories */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.name}
                    onClick={() => setSelectedCategory(category.name)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors text-left ${
                      selectedCategory === category.name
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center">
                      <category.icon className="w-4 h-4 mr-3" />
                      <span className="font-medium text-sm">{category.name}</span>
                    </div>
                    <span className="text-sm font-semibold">{category.count}</span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Quick Contact */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-gradient-to-br from-emerald-600 to-blue-600 rounded-2xl p-6 text-white"
            >
              <h3 className="text-xl font-bold mb-4">Still Need Help?</h3>
              <p className="text-emerald-100 mb-6 text-sm">
                Can't find the answer you're looking for? Our export specialists are here to help.
              </p>
              <button className="w-full bg-white text-emerald-600 py-3 rounded-lg hover:shadow-lg transition-all font-semibold mb-3">
                Contact Support
              </button>
              <button className="w-full border-2 border-white text-white py-3 rounded-lg hover:bg-white hover:text-emerald-600 transition-all font-semibold">
                Request Quote
              </button>
            </motion.div>
          </div>

          {/* FAQ Content */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedCategory === 'All' ? 'All Questions' : selectedCategory}
                </h2>
                <span className="text-gray-600">
                  {filteredFAQs.length} question{filteredFAQs.length !== 1 ? 's' : ''} found
                  {searchTerm && ` for "${searchTerm}"`}
                </span>
              </div>
            </motion.div>

            {filteredFAQs.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <HelpCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No questions found</h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your search or browse different categories
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('All');
                  }}
                  className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold"
                >
                  Show All Questions
                </button>
              </motion.div>
            ) : (
              <div className="space-y-4">
                {filteredFAQs.map((faq, index) => (
                  <motion.div
                    key={faq.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden"
                  >
                    <button
                      onClick={() => toggleFAQ(faq.id)}
                      className="w-full p-6 text-left hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-inset"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <span className="bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full">
                              {faq.category}
                            </span>
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900 pr-8">
                            {faq.question}
                          </h3>
                        </div>
                        <div className="flex-shrink-0">
                          {openFAQ === faq.id ? (
                            <ChevronUp className="w-5 h-5 text-gray-500" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-500" />
                          )}
                        </div>
                      </div>
                    </button>
                    
                    <AnimatePresence>
                      {openFAQ === faq.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-6 pb-6 border-t border-gray-100">
                            <div className="pt-4">
                              <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                                {faq.answer}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16"
        >
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Still Have Questions?</h3>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Our export specialists are available to provide detailed answers and personalized guidance 
              for your specific requirements.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-emerald-600 text-white px-8 py-4 rounded-lg hover:bg-emerald-700 transition-colors font-semibold">
                Contact Support Team
              </button>
              <button className="border border-emerald-600 text-emerald-600 px-8 py-4 rounded-lg hover:bg-emerald-50 transition-colors font-semibold">
                Schedule a Call
              </button>
              <button className="bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition-colors font-semibold">
                WhatsApp Chat
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};