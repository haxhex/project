import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, TrendingUp, Truck, Globe } from 'lucide-react';

const newsArticles = [
  {
    id: 1,
    title: 'Iran Pomegranate Export Reaches Record High in 2024',
    excerpt: 'Iranian pomegranate exports have increased by 35% this season, driven by high demand from European and Asian markets.',
    date: '2024-01-15',
    category: 'Market Analysis',
    image: 'https://images.pexels.com/photos/5946067/pexels-photo-5946067.jpeg?auto=compress&cs=tinysrgb&w=600',
    readTime: '5 min read',
    icon: TrendingUp
  },
  {
    id: 2,
    title: 'New Cold-Chain Technology Reduces Spoilage by 40%',
    excerpt: 'Implementation of IoT sensors and AI-powered temperature monitoring has significantly improved our logistics efficiency.',
    date: '2024-01-12',
    category: 'Technology',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
    readTime: '4 min read',
    icon: Truck
  },
  {
    id: 3,
    title: 'Expanding Operations to Southeast Asian Markets',
    excerpt: 'FreshExport Pro announces new partnerships in Thailand, Malaysia, and Philippines to serve growing demand.',
    date: '2024-01-10',
    category: 'Company News',
    image: 'https://images.pexels.com/photos/1656666/pexels-photo-1656666.jpeg?auto=compress&cs=tinysrgb&w=600',
    readTime: '3 min read',
    icon: Globe
  }
];

const marketInsights = [
  { label: 'Pomegranate Price', value: '+12%', period: 'vs last month' },
  { label: 'Kiwi Demand', value: '+28%', period: 'in Europe' },
  { label: 'Onion Export', value: '+15%', period: 'this quarter' },
  { label: 'Dried Fruits', value: '+22%', period: 'year-over-year' }
];

export const NewsSection: React.FC = () => {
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
            Market Intelligence
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Latest News & Market Insights
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Stay informed with the latest trends, market analysis, and company updates
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* News Articles */}
          <div className="lg:col-span-2">
            <div className="space-y-8">
              {newsArticles.map((article, index) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-gray-50 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow group"
                >
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 md:w-2/3">
                      <div className="flex items-center mb-3">
                        <article.icon className="w-5 h-5 text-emerald-600 mr-2" />
                        <span className="text-emerald-600 font-semibold text-sm">{article.category}</span>
                        <span className="text-gray-400 mx-2">•</span>
                        <span className="text-gray-500 text-sm">{article.readTime}</span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                        {article.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {article.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="w-4 h-4 mr-2" />
                          {new Date(article.date).toLocaleDateString('en-US', { 
                            month: 'long', 
                            day: 'numeric', 
                            year: 'numeric' 
                          })}
                        </div>
                        <Link
                          to={`/blog/article-${article.id}`}
                          className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-semibold transition-colors"
                        >
                          Read More
                          <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-center mt-8"
            >
              <Link
                to="/blog"
                className="inline-flex items-center bg-gradient-to-r from-emerald-500 to-blue-600 text-white px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300 font-semibold"
              >
                View All Articles
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </motion.div>
          </div>

          {/* Market Insights Sidebar */}
          <div className="space-y-8">
            {/* Price Trends */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-2xl p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">Market Trends</h3>
              <div className="space-y-4">
                {marketInsights.map((insight, index) => (
                  <motion.div
                    key={insight.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center justify-between"
                  >
                    <div>
                      <h4 className="font-semibold text-gray-900">{insight.label}</h4>
                      <p className="text-sm text-gray-600">{insight.period}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-emerald-600">{insight.value}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Newsletter Signup */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-gray-900 rounded-2xl p-6 text-white"
            >
              <h3 className="text-xl font-bold mb-3">Market Intelligence Newsletter</h3>
              <p className="text-gray-300 mb-6 text-sm">
                Get weekly updates on market trends, pricing, and export opportunities.
              </p>
              <form className="space-y-4">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full px-4 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-emerald-500 to-blue-600 text-white py-3 rounded-lg hover:shadow-lg transition-all duration-300 font-semibold"
                >
                  Subscribe Now
                </button>
              </form>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">This Month</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Containers Shipped</span>
                  <span className="font-bold text-gray-900">245</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">New Partners</span>
                  <span className="font-bold text-gray-900">12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Quality Score</span>
                  <span className="font-bold text-emerald-600">99.8%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">On-Time Delivery</span>
                  <span className="font-bold text-blue-600">100%</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};