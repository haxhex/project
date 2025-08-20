import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Calendar, User, Clock, TrendingUp, Search, Filter,
  ArrowRight, Tag, BookOpen, Globe, BarChart3, Leaf
} from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: 'Iran Pomegranate Export Market Analysis 2024',
    slug: 'iran-pomegranate-export-analysis-2024',
    excerpt: 'Comprehensive analysis of Iran\'s pomegranate export trends, key markets, and growth projections for 2024. Discover opportunities in emerging markets.',
    content: 'Iran continues to dominate the global pomegranate market...',
    author: 'Sarah Al-Zahra',
    authorTitle: 'Market Analysis Expert',
    publishDate: '2024-01-15',
    readTime: '8 min read',
    category: 'Market Analysis',
    tags: ['Pomegranate', 'Iran', 'Export', 'Market Trends'],
    image: 'https://images.pexels.com/photos/5946067/pexels-photo-5946067.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true,
    views: 1250
  },
  {
    id: 2,
    title: 'Cold Chain Best Practices for Fruit Exports',
    slug: 'cold-chain-best-practices-fruit-exports',
    excerpt: 'Essential guidelines for maintaining optimal temperature and humidity during fruit transportation to ensure maximum shelf life and quality.',
    content: 'Cold chain management is crucial for successful fruit exports...',
    author: 'Ahmed Mansouri',
    authorTitle: 'Logistics Director',
    publishDate: '2024-01-12',
    readTime: '6 min read',
    category: 'Logistics',
    tags: ['Cold Chain', 'Logistics', 'Quality Control', 'Temperature'],
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false,
    views: 980
  },
  {
    id: 3,
    title: 'GLOBALG.A.P Certification: A Complete Guide',
    slug: 'globalgap-certification-complete-guide',
    excerpt: 'Everything you need to know about GLOBALG.A.P certification, its benefits for exporters, and the step-by-step process to achieve compliance.',
    content: 'GLOBALG.A.P certification has become essential for accessing premium markets...',
    author: 'Dr. Hassan Rahmani',
    authorTitle: 'Quality Assurance Manager',
    publishDate: '2024-01-10',
    readTime: '10 min read',
    category: 'Quality Standards',
    tags: ['GLOBALG.A.P', 'Certification', 'Quality', 'Standards'],
    image: 'https://images.pexels.com/photos/5946070/pexels-photo-5946070.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true,
    views: 1450
  },
  {
    id: 4,
    title: 'Sustainable Packaging Solutions for Fresh Produce',
    slug: 'sustainable-packaging-solutions-fresh-produce',
    excerpt: 'Exploring eco-friendly packaging alternatives that reduce environmental impact while maintaining product freshness and appeal.',
    content: 'The fresh produce industry is embracing sustainable packaging solutions...',
    author: 'Elena Petrov',
    authorTitle: 'Sustainability Coordinator',
    publishDate: '2024-01-08',
    readTime: '7 min read',
    category: 'Sustainability',
    tags: ['Packaging', 'Sustainability', 'Environment', 'Innovation'],
    image: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false,
    views: 750
  },
  {
    id: 5,
    title: 'Kiwi Fruit Export: Seasonal Timing and Market Opportunities',
    slug: 'kiwi-fruit-export-seasonal-timing-market-opportunities',
    excerpt: 'Understanding the optimal harvest timing, storage conditions, and market windows for successful kiwi fruit exports.',
    content: 'Kiwi fruit exports require precise timing and careful handling...',
    author: 'Mohammad Hosseini',
    authorTitle: 'Agricultural Specialist',
    publishDate: '2024-01-05',
    readTime: '5 min read',
    category: 'Product Focus',
    tags: ['Kiwi', 'Seasonal', 'Timing', 'Export Strategy'],
    image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false,
    views: 620
  },
  {
    id: 6,
    title: 'Payment Terms in International Fresh Produce Trade',
    slug: 'payment-terms-international-fresh-produce-trade',
    excerpt: 'Comprehensive guide to payment methods, risk management, and financial instruments used in global fruit and vegetable trade.',
    content: 'International trade in perishables requires careful consideration of payment terms...',
    author: 'Fatima Al-Rashid',
    authorTitle: 'Trade Finance Expert',
    publishDate: '2024-01-03',
    readTime: '9 min read',
    category: 'Trade Finance',
    tags: ['Payment', 'Finance', 'LC', 'Trade Terms'],
    image: 'https://images.pexels.com/photos/6801874/pexels-photo-6801874.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false,
    views: 890
  }
];

const categories = [
  { name: 'All', count: blogPosts.length, icon: BookOpen },
  { name: 'Market Analysis', count: 2, icon: BarChart3 },
  { name: 'Logistics', count: 1, icon: TrendingUp },
  { name: 'Quality Standards', count: 1, icon: Globe },
  { name: 'Sustainability', count: 1, icon: Leaf },
  { name: 'Product Focus', count: 1, icon: Tag },
];

export const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date'); // date, views, title

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    switch (sortBy) {
      case 'views':
        return b.views - a.views;
      case 'title':
        return a.title.localeCompare(b.title);
      default:
        return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime();
    }
  });

  const featuredPost = blogPosts.find(post => post.featured);
  const recentPosts = sortedPosts.filter(post => !post.featured).slice(0, 5);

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
            <h1 className="text-5xl font-bold mb-4">Export Insights & News</h1>
            <p className="text-xl max-w-3xl mx-auto mb-8">
              Stay ahead with the latest market trends, trade insights, and expert analysis 
              in the fresh produce export industry.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center">
                <Globe className="w-5 h-5 mr-2" />
                Market Intelligence
              </div>
              <div className="flex items-center">
                <TrendingUp className="w-5 h-5 mr-2" />
                Industry Trends
              </div>
              <div className="flex items-center">
                <BookOpen className="w-5 h-5 mr-2" />
                Expert Guides
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Post */}
        {featuredPost && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="lg:grid lg:grid-cols-2 lg:gap-0">
                <div className="relative">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-64 lg:h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Featured
                    </span>
                  </div>
                </div>
                <div className="p-8 lg:p-12">
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold mr-4">
                      {featuredPost.category}
                    </span>
                    <Calendar className="w-4 h-4 mr-1" />
                    <span className="mr-4">{new Date(featuredPost.publishDate).toLocaleDateString()}</span>
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                  
                  <h2 className="text-3xl font-bold text-gray-900 mb-4 hover:text-emerald-600 transition-colors">
                    <Link to={`/blog/${featuredPost.slug}`}>
                      {featuredPost.title}
                    </Link>
                  </h2>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                      <div>
                        <p className="font-semibold text-gray-900">{featuredPost.author}</p>
                        <p className="text-sm text-gray-500">{featuredPost.authorTitle}</p>
                      </div>
                    </div>
                    
                    <Link
                      to={`/blog/${featuredPost.slug}`}
                      className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-semibold"
                    >
                      Read More
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        )}

        <div className="lg:grid lg:grid-cols-4 lg:gap-12">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search and Filter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  {/* Search */}
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        placeholder="Search articles..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                      />
                    </div>
                  </div>

                  {/* Sort */}
                  <div className="flex items-center space-x-4">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    >
                      <option value="date">Latest First</option>
                      <option value="views">Most Popular</option>
                      <option value="title">Alphabetical</option>
                    </select>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Articles Grid */}
            <div className="space-y-8">
              {sortedPosts.filter(post => !post.featured).map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 md:w-2/3">
                      <div className="flex items-center text-sm text-gray-500 mb-3">
                        <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold mr-4">
                          {post.category}
                        </span>
                        <Calendar className="w-4 h-4 mr-1" />
                        <span className="mr-4">{new Date(post.publishDate).toLocaleDateString()}</span>
                        <Clock className="w-4 h-4 mr-1" />
                        <span className="mr-4">{post.readTime}</span>
                        <span className="text-xs">{post.views} views</span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                        <Link to={`/blog/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h3>
                      
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-gray-300 rounded-full mr-3"></div>
                          <div>
                            <p className="font-medium text-gray-900 text-sm">{post.author}</p>
                            <p className="text-xs text-gray-500">{post.authorTitle}</p>
                          </div>
                        </div>
                        
                        <Link
                          to={`/blog/${post.slug}`}
                          className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-semibold text-sm"
                        >
                          Read More
                          <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                      
                      {/* Tags */}
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <div className="flex flex-wrap gap-2">
                          {post.tags.map((tag, tagIndex) => (
                            <span
                              key={tagIndex}
                              className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs hover:bg-emerald-100 hover:text-emerald-700 transition-colors cursor-pointer"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {sortedPosts.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria</p>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 mt-12 lg:mt-0 space-y-8">
            {/* Categories */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.name}
                    onClick={() => setSelectedCategory(category.name)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                      selectedCategory === category.name
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center">
                      <category.icon className="w-4 h-4 mr-3" />
                      <span className="font-medium">{category.name}</span>
                    </div>
                    <span className="text-sm font-semibold">{category.count}</span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Popular Posts */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">Popular Articles</h3>
              <div className="space-y-4">
                {recentPosts.slice(0, 3).map((post, index) => (
                  <div key={post.id} className="group">
                    <Link
                      to={`/blog/${post.slug}`}
                      className="block hover:bg-gray-50 p-3 rounded-lg transition-colors"
                    >
                      <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors line-clamp-2">
                        {post.title}
                      </h4>
                      <div className="flex items-center text-xs text-gray-500">
                        <Calendar className="w-3 h-3 mr-1" />
                        <span className="mr-3">{new Date(post.publishDate).toLocaleDateString()}</span>
                        <span>{post.views} views</span>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Newsletter */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="bg-gradient-to-br from-emerald-600 to-blue-600 rounded-2xl p-6 text-white"
            >
              <h3 className="text-xl font-bold mb-4">Stay Updated</h3>
              <p className="text-emerald-100 mb-6 text-sm">
                Get the latest export insights and market analysis delivered to your inbox.
              </p>
              <form className="space-y-4">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full px-4 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full bg-white text-emerald-600 py-3 rounded-lg hover:shadow-lg transition-all font-semibold"
                >
                  Subscribe
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};