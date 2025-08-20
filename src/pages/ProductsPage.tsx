import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter, Calendar, MapPin, Package, ArrowRight } from 'lucide-react';

const categories = [
  { id: 'all', name: 'All Products', count: 24 },
  { id: 'fruits', name: 'Fresh Fruits', count: 12 },
  { id: 'vegetables', name: 'Vegetables', count: 8 },
  { id: 'dried', name: 'Dried Fruits', count: 3 },
  { id: 'nuts', name: 'Nuts & Seeds', count: 1 },
];

const products = [
  {
    id: 1,
    name: 'Fresh Pomegranate',
    category: 'fruits',
    slug: 'fresh-pomegranate',
    image: 'https://images.pexels.com/photos/5946067/pexels-photo-5946067.jpeg?auto=compress&cs=tinysrgb&w=600',
    season: 'Oct - Feb',
    origin: 'Iran',
    packaging: '4kg, 10kg boxes',
    description: 'Premium Wonderful variety with deep red arils and exceptional sweetness.',
    badge: 'Best Seller',
    badgeColor: 'bg-red-500'
  },
  {
    id: 2,
    name: 'Fresh Kiwi',
    category: 'fruits',
    slug: 'fresh-kiwi',
    image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=600',
    season: 'Nov - May',
    origin: 'Iran',
    packaging: '3kg, 7kg trays',
    description: 'Hayward variety with optimal Brix levels and extended shelf life.',
    badge: 'Premium',
    badgeColor: 'bg-emerald-500'
  },
  // Add more products...
  {
    id: 3,
    name: 'Fresh Onions',
    category: 'vegetables',
    slug: 'fresh-onions',
    image: 'https://images.pexels.com/photos/1656666/pexels-photo-1656666.jpeg?auto=compress&cs=tinysrgb&w=600',
    season: 'Year-round',
    origin: 'Iran',
    packaging: '25kg mesh bags',
    description: 'Yellow and red varieties with strong pungency and long storage life.',
    badge: 'Year-round',
    badgeColor: 'bg-blue-500'
  },
  {
    id: 4,
    name: 'Dried Apricots',
    category: 'dried',
    slug: 'dried-apricots',
    image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=600',
    season: 'Year-round',
    origin: 'Iran',
    packaging: '5kg, 12.5kg cartons',
    description: 'Sun-dried apricots with natural sweetness and vibrant orange color.',
    badge: 'Organic',
    badgeColor: 'bg-green-500'
  },
  {
    id: 5,
    name: 'Fresh Apples',
    category: 'fruits',
    slug: 'fresh-apples',
    image: 'https://images.pexels.com/photos/209439/pexels-photo-209439.jpeg?auto=compress&cs=tinysrgb&w=600',
    season: 'Sep - Mar',
    origin: 'Iran',
    packaging: '18kg boxes',
    description: 'Red Delicious and Granny Smith varieties with excellent storage quality.',
    badge: 'Premium',
    badgeColor: 'bg-emerald-500'
  },
  {
    id: 6,
    name: 'Fresh Oranges',
    category: 'fruits',
    slug: 'fresh-oranges',
    image: 'https://images.pexels.com/photos/1002703/pexels-photo-1002703.jpeg?auto=compress&cs=tinysrgb&w=600',
    season: 'Nov - Apr',
    origin: 'Iran',
    packaging: '15kg cartons',
    description: 'Valencia and Navel varieties with high juice content and natural sweetness.',
    badge: 'Juicy',
    badgeColor: 'bg-orange-500'
  },
  {
    id: 7,
    name: 'Fresh Potatoes',
    category: 'vegetables',
    slug: 'fresh-potatoes',
    image: 'https://images.pexels.com/photos/144248/potatoes-vegetables-erdfrucht-bio-144248.jpeg?auto=compress&cs=tinysrgb&w=600',
    season: 'Mar - Aug',
    origin: 'Iran',
    packaging: '25kg, 50kg bags',
    description: 'Agria and Marfona varieties perfect for processing and fresh consumption.',
    badge: 'Versatile',
    badgeColor: 'bg-yellow-600'
  },
  {
    id: 8,
    name: 'Fresh Carrots',
    category: 'vegetables',
    slug: 'fresh-carrots',
    image: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600',
    season: 'Year-round',
    origin: 'Iran',
    packaging: '10kg bags',
    description: 'Crisp, sweet carrots with high beta-carotene content and vibrant color.',
    badge: 'Healthy',
    badgeColor: 'bg-orange-400'
  }
];

export const ProductsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (category === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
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
            <h1 className="text-5xl font-bold mb-4">Our Product Range</h1>
            <p className="text-xl max-w-3xl mx-auto">
              Premium quality fresh fruits, vegetables, and dried products with international certifications
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters and Search */}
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
                    placeholder="Search products..."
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
                    key={category.id}
                    onClick={() => handleCategoryChange(category.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category.name} ({category.count})
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Results Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 flex items-center justify-between"
        >
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedCategory === 'all' ? 'All Products' : categories.find(c => c.id === selectedCategory)?.name}
            </h2>
            <p className="text-gray-600">
              {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
              {searchTerm && ` for "${searchTerm}"`}
            </p>
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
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
                  <span className={`${product.badgeColor} text-white text-xs font-semibold px-3 py-1 rounded-full`}>
                    {product.badge}
                  </span>
                </div>
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Link
                      to={`/products/${product.category}/${product.slug}`}
                      className="bg-white text-emerald-600 px-6 py-2 rounded-full font-semibold hover:bg-emerald-600 hover:text-white transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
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
                    <span>Origin: {product.origin}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Package className="w-4 h-4 mr-2 text-emerald-600" />
                    <span>{product.packaging}</span>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-col gap-2">
                  <Link
                    to={`/products/${product.category}/${product.slug}`}
                    className="inline-flex items-center justify-center bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors font-semibold"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                  <Link
                    to="/rfq"
                    className="inline-flex items-center justify-center border border-emerald-600 text-emerald-600 px-4 py-2 rounded-lg hover:bg-emerald-50 transition-colors font-semibold"
                  >
                    Request Quote
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-20"
          >
            <div className="text-gray-400 mb-4">
              <Filter className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search or filter criteria
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSearchParams({});
              }}
              className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold"
            >
              Clear Filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};