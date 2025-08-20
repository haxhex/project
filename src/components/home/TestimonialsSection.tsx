import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, Building2, MapPin } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Ahmed Al-Rashid',
    position: 'Import Manager',
    company: 'Gulf Fresh Trading',
    location: 'Dubai, UAE',
    rating: 5,
    text: 'FreshExport Pro has been our most reliable supplier for over 5 years. Their pomegranates and kiwis are consistently top quality, and their logistics team ensures on-time delivery every single time.',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: 2,
    name: 'Maria Schmidt',
    position: 'Procurement Director',
    company: 'Euro Organic Foods',
    location: 'Munich, Germany',
    rating: 5,
    text: 'The quality of their organic products is exceptional. All certifications are always up to date, and their traceability system gives us complete confidence in the supply chain.',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: 3,
    name: 'Raj Patel',
    position: 'Operations Manager',
    company: 'Asia Fresh Imports',
    location: 'Singapore',
    rating: 5,
    text: 'Their customer service is outstanding. They respond to all queries within hours and always provide detailed documentation. The cold-chain maintenance is perfect.',
    image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: 4,
    name: 'Elena Volkov',
    position: 'Supply Chain Director',
    company: 'Premium Fruits Russia',
    location: 'Moscow, Russia',
    rating: 5,
    text: 'Working with FreshExport Pro for 3 years now. Their seasonal planning support and flexible MOQs have helped us optimize our inventory and reduce costs significantly.',
    image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150'
  }
];

export const TestimonialsSection: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-emerald-600 font-semibold mb-2"
          >
            Client Success Stories
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            What Our Partners Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Trusted by leading importers and distributors across the globe
          </motion.p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main Testimonial */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="p-8 lg:p-12"
              >
                <Quote className="w-12 h-12 text-emerald-600 mb-6" />
                
                <div className="grid lg:grid-cols-3 gap-8 items-center">
                  <div className="lg:col-span-2">
                    {/* Rating */}
                    <div className="flex items-center mb-4">
                      {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    
                    {/* Testimonial Text */}
                    <blockquote className="text-xl text-gray-700 leading-relaxed mb-6">
                      "{testimonials[currentTestimonial].text}"
                    </blockquote>
                    
                    {/* Author Info */}
                    <div className="space-y-2">
                      <h4 className="text-lg font-bold text-gray-900">
                        {testimonials[currentTestimonial].name}
                      </h4>
                      <p className="text-gray-600">
                        {testimonials[currentTestimonial].position}
                      </p>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Building2 className="w-4 h-4 mr-2" />
                        <span className="mr-4">{testimonials[currentTestimonial].company}</span>
                        <MapPin className="w-4 h-4 mr-2" />
                        <span>{testimonials[currentTestimonial].location}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Author Image */}
                  <div className="text-center lg:text-right">
                    <img
                      src={testimonials[currentTestimonial].image}
                      alt={testimonials[currentTestimonial].name}
                      className="w-24 h-24 lg:w-32 lg:h-32 rounded-full mx-auto lg:ml-auto object-cover shadow-lg"
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="absolute top-1/2 transform -translate-y-1/2 -left-4 lg:-left-12">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center text-gray-600 hover:text-emerald-600"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>
          <div className="absolute top-1/2 transform -translate-y-1/2 -right-4 lg:-right-12">
            <button
              onClick={nextTestimonial}
              className="w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center text-gray-600 hover:text-emerald-600"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Testimonial Indicators */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial 
                    ? 'bg-emerald-600 w-8' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Trust Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
        >
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h4 className="text-3xl font-bold text-emerald-600 mb-2">4.9/5</h4>
            <p className="text-gray-600">Average Rating</p>
            <p className="text-sm text-gray-500 mt-1">From 200+ reviews</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h4 className="text-3xl font-bold text-blue-600 mb-2">96%</h4>
            <p className="text-gray-600">Client Retention</p>
            <p className="text-sm text-gray-500 mt-1">Long-term partnerships</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h4 className="text-3xl font-bold text-purple-600 mb-2">24h</h4>
            <p className="text-gray-600">Response Time</p>
            <p className="text-sm text-gray-500 mt-1">Average quote delivery</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};