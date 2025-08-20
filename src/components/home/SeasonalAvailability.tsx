import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const seasonalData = [
  {
    product: 'Pomegranate',
    months: [10, 11, 12, 1, 2],
    peak: [11, 12],
    color: 'bg-red-500'
  },
  {
    product: 'Kiwi',
    months: [11, 12, 1, 2, 3, 4, 5],
    peak: [1, 2, 3],
    color: 'bg-green-500'
  },
  {
    product: 'Apple',
    months: [9, 10, 11, 12, 1, 2, 3],
    peak: [10, 11, 12],
    color: 'bg-red-400'
  },
  {
    product: 'Orange',
    months: [11, 12, 1, 2, 3, 4],
    peak: [12, 1, 2],
    color: 'bg-orange-500'
  },
  {
    product: 'Onion',
    months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    peak: [4, 5, 6, 7, 8, 9],
    color: 'bg-yellow-600'
  },
  {
    product: 'Potato',
    months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    peak: [3, 4, 5, 6, 7, 8],
    color: 'bg-yellow-700'
  }
];

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const SeasonalAvailability: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center mb-4"
          >
            <Calendar className="w-8 h-8 text-emerald-600 mr-3" />
            <p className="text-emerald-600 font-semibold text-lg">Seasonal Planning</p>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Product Availability Calendar
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Plan your imports with our comprehensive seasonal availability guide
          </motion.p>
        </div>

        {/* Calendar Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-500 to-blue-600 p-6">
            <h3 className="text-2xl font-bold text-white text-center">2024 Harvest & Export Calendar</h3>
          </div>

          {/* Calendar Table */}
          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="text-left py-4 px-2 font-semibold text-gray-700 min-w-[120px]">Product</th>
                    {monthNames.map((month, index) => (
                      <th key={month} className="text-center py-4 px-2 font-semibold text-gray-700 min-w-[50px]">
                        <div className="text-sm">{month}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {seasonalData.map((item, index) => (
                    <motion.tr
                      key={item.product}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="border-t border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-4 px-2 font-medium text-gray-900">{item.product}</td>
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((month) => (
                        <td key={month} className="text-center py-4 px-2">
                          {item.months.includes(month) && (
                            <div
                              className={`w-6 h-6 rounded mx-auto ${
                                item.peak.includes(month) 
                                  ? `${item.color} shadow-lg` 
                                  : `${item.color} opacity-50`
                              }`}
                              title={item.peak.includes(month) ? 'Peak Season' : 'Available'}
                            />
                          )}
                        </td>
                      ))}
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Legend */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-emerald-500 rounded mr-2"></div>
                <span>Peak Season - Best Quality & Pricing</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-emerald-500 opacity-50 rounded mr-2"></div>
                <span>Available - Standard Quality</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link
            to="/pricing"
            className="inline-flex items-center bg-gradient-to-r from-emerald-500 to-blue-600 text-white px-8 py-4 rounded-full hover:shadow-lg transition-all duration-300 font-semibold"
          >
            View Detailed Pricing Calendar
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};