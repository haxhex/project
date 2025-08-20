import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, Download, Mail, Phone, ArrowRight } from 'lucide-react';

export const CTASection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.1\'%3E%3Ccircle cx=\'7\' cy=\'7\' r=\'7\'/%3E%3Ccircle cx=\'53\' cy=\'7\' r=\'7\'/%3E%3Ccircle cx=\'7\' cy=\'53\' r=\'7\'/%3E%3Ccircle cx=\'53\' cy=\'53\' r=\'7\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-white mb-6"
          >
            Ready to Start Importing?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-white/90 max-w-3xl mx-auto mb-8"
          >
            Join hundreds of successful importers who trust us with their fresh produce needs. 
            Get your personalized quote in less than 24 hours.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Main CTA */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h3 className="text-3xl font-bold text-white mb-6">
              Get Started in 3 Easy Steps
            </h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center text-white">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-sm font-bold">1</span>
                </div>
                <span>Submit your requirements through our RFQ form</span>
              </div>
              <div className="flex items-center text-white">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-sm font-bold">2</span>
                </div>
                <span>Receive detailed quote with specifications within 24h</span>
              </div>
              <div className="flex items-center text-white">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-sm font-bold">3</span>
                </div>
                <span>Confirm order and track your shipment to delivery</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/rfq"
                className="bg-white text-emerald-600 px-8 py-4 rounded-full hover:shadow-xl transition-all duration-300 font-bold text-lg inline-flex items-center justify-center group"
              >
                Request Quote Now
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-emerald-600 transition-all duration-300 font-bold inline-flex items-center justify-center">
                <Download className="w-5 h-5 mr-2" />
                Download Catalog
              </button>
            </div>
          </motion.div>

          {/* Right Side - Contact Options */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20"
          >
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              Need Immediate Assistance?
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-center p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-colors cursor-pointer">
                <MessageCircle className="w-8 h-8 text-green-400 mr-4" />
                <div>
                  <h4 className="text-white font-semibold">WhatsApp Chat</h4>
                  <p className="text-white/80 text-sm">Instant support & quick quotes</p>
                  <p className="text-green-400 font-medium">+971 50 123 4567</p>
                </div>
              </div>

              <div className="flex items-center p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-colors cursor-pointer">
                <Phone className="w-8 h-8 text-blue-400 mr-4" />
                <div>
                  <h4 className="text-white font-semibold">Call Our Experts</h4>
                  <p className="text-white/80 text-sm">Speak directly with our team</p>
                  <p className="text-blue-400 font-medium">+971 4 123 4567</p>
                </div>
              </div>

              <div className="flex items-center p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-colors cursor-pointer">
                <Mail className="w-8 h-8 text-purple-400 mr-4" />
                <div>
                  <h4 className="text-white font-semibold">Email Inquiry</h4>
                  <p className="text-white/80 text-sm">Detailed product information</p>
                  <p className="text-purple-400 font-medium">export@freshpro.com</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-lg border border-yellow-400/30">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-yellow-400 rounded-full mr-3 animate-pulse"></div>
                <p className="text-white text-sm font-medium">
                  Our export team is online now! Average response time: 15 minutes
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          <div>
            <h4 className="text-2xl font-bold text-white mb-1">24h</h4>
            <p className="text-white/80 text-sm">Quote Response</p>
          </div>
          <div>
            <h4 className="text-2xl font-bold text-white mb-1">99.2%</h4>
            <p className="text-white/80 text-sm">On-Time Delivery</p>
          </div>
          <div>
            <h4 className="text-2xl font-bold text-white mb-1">200+</h4>
            <p className="text-white/80 text-sm">Global Partners</p>
          </div>
          <div>
            <h4 className="text-2xl font-bold text-white mb-1">15+</h4>
            <p className="text-white/80 text-sm">Years Experience</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};