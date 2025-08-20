import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, MapPin, Package } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const featuredProducts = [
  {
    id: 1,
    name: 'Fresh Pomegranate',
    category: 'fruits',
    slug: 'fresh-pomegranate',
    image: 'https://images.pexels.com/photos/5946067/pexels-photo-5946067.jpeg?auto=compress&cs=tinysrgb&w=800',
    season: 'Oct - Feb',
    origin: 'Iran',
    packaging: '4kg, 10kg boxes',
    description: 'Premium Wonderful variety with deep red arils and exceptional sweetness.',
    badge: 'Best Seller'
  },
  {
    id: 2,
    name: 'Fresh Kiwi',
    category: 'fruits',
    slug: 'fresh-kiwi',
    image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=800',
    season: 'Nov - May',
    origin: 'Iran',
    packaging: '3kg, 7kg trays',
    description: 'Hayward variety with optimal Brix levels and extended shelf life.',
    badge: 'Premium'
  },
  {
    id: 3,
    name: 'Fresh Onions',
    category: 'vegetables',
    slug: 'fresh-onions',
    image: 'https://images.pexels.com/photos/1656666/pexels-photo-1656666.jpeg?auto=compress&cs=tinysrgb&w=800',
    season: 'Year-round',
    origin: 'Iran',
    packaging: '25kg mesh bags',
    description: 'Yellow and red varieties with strong pungency and long storage life.',
    badge: 'Year-round'
  },
  {
    id: 4,
    name: 'Dried Apricots',
    category: 'dried',
    slug: 'dried-apricots',
    image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=800',
    season: 'Year-round',
    origin: 'Iran',
    packaging: '5kg, 12.5kg cartons',
    description: 'Sun-dried apricots with natural sweetness and vibrant orange color.',
    badge: 'Organic'
  }
];

export const ProductsPreview: React.FC = () => {
  const { t } = useLanguage();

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
            {t('products.ourProductRange')}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            {t('products.premiumExportProducts')}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            {t('products.carefullySelected')}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
            >
              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {t(`products.${product.badge.toLowerCase().replace(/[^a-zA-Z]/g, '')}`)}
                  </span>
                </div>
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </div>

              {/* Product Details */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>

                {/* Product Info */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 mr-2 text-emerald-600" />
                    <span>{product.season}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-2 text-emerald-600" />
                    <span>{product.origin}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Package className="w-4 h-4 mr-2 text-emerald-600" />
                    <span>{product.packaging}</span>
                  </div>
                </div>

                {/* CTA */}
                <Link
                  to={`/products/${product.category}/${product.slug}`}
                  className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-semibold transition-colors group"
                >
                  {t('products.viewDetails')}
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Products CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <Link
            to="/products"
            className="inline-flex items-center bg-gradient-to-r from-emerald-500 to-blue-600 text-white px-8 py-4 rounded-full hover:shadow-lg transition-all duration-300 font-semibold"
          >
            {t('products.viewAllProducts')}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};