import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Calendar, Clock, User, ArrowLeft, Share2, BookOpen,
  Facebook, Twitter, Linkedin, Tag, Eye, ThumbsUp
} from 'lucide-react';

// Mock blog post data - in real app this would come from CMS
const blogPostData = {
  'iran-pomegranate-export-analysis-2024': {
    id: 1,
    title: 'Iran Pomegranate Export Market Analysis 2024',
    subtitle: 'Comprehensive analysis of Iran\'s pomegranate export trends, key markets, and growth projections for 2024',
    author: 'Sarah Al-Zahra',
    authorTitle: 'Market Analysis Expert',
    authorBio: 'Sarah is a senior market analyst with over 10 years of experience in fresh produce exports. She specializes in Middle Eastern fruit markets and trade analysis.',
    publishDate: '2024-01-15',
    readTime: '8 min read',
    category: 'Market Analysis',
    tags: ['Pomegranate', 'Iran', 'Export', 'Market Trends', 'Analysis'],
    image: 'https://images.pexels.com/photos/5946067/pexels-photo-5946067.jpeg?auto=compress&cs=tinysrgb&w=1200',
    views: 1250,
    likes: 89,
    content: `
      <p class="lead">Iran's pomegranate export industry continues to show remarkable resilience and growth, with 2024 marking a pivotal year for the sector. This comprehensive analysis examines current market trends, key export destinations, and future opportunities for Iranian pomegranate producers and exporters.</p>

      <h2>Market Overview</h2>
      <p>Iran remains the world's largest producer and exporter of pomegranates, accounting for approximately 76% of global production. The country's ideal climate conditions, traditional farming expertise, and established supply chains have positioned it as the dominant force in the international pomegranate market.</p>

      <p>In 2024, Iranian pomegranate exports are projected to reach 450,000 tons, representing a 12% increase from the previous year. This growth is driven by expanding demand in traditional markets and successful penetration into emerging economies.</p>

      <h3>Key Statistics for 2024:</h3>
      <ul>
        <li>Total export volume: 450,000 tons (projected)</li>
        <li>Export value: $680 million USD</li>
        <li>Growth rate: 12% year-over-year</li>
        <li>Number of export destinations: 65+ countries</li>
        <li>Peak export months: October - February</li>
      </ul>

      <h2>Major Export Destinations</h2>
      <p>Iranian pomegranates reach markets across six continents, with particular strength in the following regions:</p>

      <h3>1. European Union (35% of exports)</h3>
      <p>The EU remains Iran's largest export market, with Germany, Netherlands, and France leading import volumes. European consumers increasingly appreciate the Wonderful variety's quality and the traditional Mollar variety's unique taste profile.</p>

      <h3>2. Persian Gulf States (25% of exports)</h3>
      <p>UAE, Kuwait, and Saudi Arabia continue to be reliable markets with consistent demand throughout the season. The proximity and established trade relationships make these markets particularly attractive for Iranian exporters.</p>

      <h3>3. Asian Markets (20% of exports)</h3>
      <p>Russia, India, and Bangladesh have emerged as significant buyers, with Russia showing particular interest in premium grades. The growing middle class in these markets supports sustained demand growth.</p>

      <h2>Quality Standards and Certifications</h2>
      <p>Meeting international quality standards remains crucial for market access and premium pricing. Iranian producers have increasingly adopted international certifications:</p>

      <ul>
        <li><strong>GLOBALG.A.P:</strong> Over 200 Iranian farms now certified</li>
        <li><strong>Organic certifications:</strong> 15% growth in organic pomegranate production</li>
        <li><strong>HACCP compliance:</strong> Standard requirement for processing facilities</li>
      </ul>

      <h2>Market Challenges and Opportunities</h2>

      <h3>Challenges:</h3>
      <ul>
        <li>International sanctions affecting payment mechanisms</li>
        <li>Competition from emerging producers (Turkey, India)</li>
        <li>Climate change impacts on production seasons</li>
        <li>Rising logistics and transportation costs</li>
      </ul>

      <h3>Opportunities:</h3>
      <ul>
        <li>Growing health consciousness driving pomegranate demand</li>
        <li>Expansion into African and Latin American markets</li>
        <li>Value-added products (juice, arils, dried products)</li>
        <li>Direct-to-consumer e-commerce channels</li>
      </ul>

      <h2>Price Trends and Forecasts</h2>
      <p>Pomegranate prices have shown stability with gradual upward trends, supported by strong demand and controlled supply. Premium varieties command significant price premiums, particularly in European markets.</p>

      <p>Current price ranges (FOB Iran):
      <ul>
        <li>Grade A (500g+): $1.20-1.50 per kg</li>
        <li>Grade B (350-500g): $0.90-1.20 per kg</li>
        <li>Processing grade: $0.60-0.80 per kg</li>
      </ul>

      <h2>Future Outlook</h2>
      <p>The Iranian pomegranate export industry is well-positioned for continued growth, driven by several key factors:</p>

      <ul>
        <li><strong>Technology adoption:</strong> Modern packaging and processing facilities</li>
        <li><strong>Market diversification:</strong> Reduced dependency on traditional markets</li>
        <li><strong>Quality improvement:</strong> Continuous investment in certification and standards</li>
        <li><strong>Value addition:</strong> Processing facilities for juice and dried products</li>
      </ul>

      <h2>Recommendations for Exporters</h2>
      <p>To maximize opportunities in the evolving pomegranate market, exporters should consider:</p>

      <ol>
        <li>Investing in international quality certifications</li>
        <li>Developing relationships with importers in emerging markets</li>
        <li>Exploring value-added product opportunities</li>
        <li>Implementing technology for supply chain transparency</li>
        <li>Building brand recognition for premium positioning</li>
      </ol>

      <h2>Conclusion</h2>
      <p>Iran's pomegranate export industry demonstrates strong fundamentals and promising growth prospects. While challenges exist, the combination of natural advantages, market knowledge, and ongoing improvements in quality and standards positions Iranian exporters well for future success.</p>

      <p>The industry's ability to adapt to changing market conditions, embrace new technologies, and maintain quality standards will be crucial for sustaining its competitive advantage in the global pomegranate market.</p>
    `,
    relatedPosts: [
      { title: 'Cold Chain Best Practices for Fruit Exports', slug: 'cold-chain-best-practices-fruit-exports' },
      { title: 'GLOBALG.A.P Certification: A Complete Guide', slug: 'globalgap-certification-complete-guide' }
    ]
  }
};

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams();
  const post = slug ? blogPostData[slug as keyof typeof blogPostData] : null;

  if (!post) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Article Not Found</h1>
          <p className="text-gray-600 mb-6">The requested article could not be found.</p>
          <Link 
            to="/blog" 
            className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-semibold"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const shareUrl = window.location.href;
  const shareTitle = post.title;

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-700 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Breadcrumb */}
            <nav className="mb-8">
              <Link 
                to="/blog" 
                className="inline-flex items-center text-gray-300 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Blog
              </Link>
            </nav>

            {/* Category */}
            <div className="mb-4">
              <span className="bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                {post.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              {post.subtitle}
            </p>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-600 rounded-full mr-3"></div>
                <div>
                  <p className="font-semibold text-white">{post.author}</p>
                  <p className="text-gray-400">{post.authorTitle}</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                {new Date(post.publishDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
              
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                {post.readTime}
              </div>
              
              <div className="flex items-center">
                <Eye className="w-4 h-4 mr-2" />
                {post.views.toLocaleString()} views
              </div>
              
              <div className="flex items-center">
                <ThumbsUp className="w-4 h-4 mr-2" />
                {post.likes} likes
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="relative">
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative h-96 overflow-hidden"
        >
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        </motion.div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-4 lg:gap-12">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <motion.article
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg p-8 lg:p-12"
            >
              <div 
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: post.content }}
                style={{
                  color: '#374151',
                  lineHeight: '1.75',
                }}
              />

              {/* Tags */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium hover:bg-emerald-200 transition-colors cursor-pointer"
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Author Bio */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">About the Author</h4>
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gray-300 rounded-full flex-shrink-0"></div>
                  <div>
                    <h5 className="font-semibold text-gray-900">{post.author}</h5>
                    <p className="text-emerald-600 font-medium mb-2">{post.authorTitle}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{post.authorBio}</p>
                  </div>
                </div>
              </div>

              {/* Share Buttons */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Share This Article</h4>
                <div className="flex space-x-4">
                  <button
                    onClick={() => window.open(`https://facebook.com/sharer/sharer.php?u=${shareUrl}`, '_blank')}
                    className="flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
                  >
                    <Facebook className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => window.open(`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`, '_blank')}
                    className="flex items-center justify-center w-12 h-12 bg-blue-400 text-white rounded-full hover:bg-blue-500 transition-colors"
                  >
                    <Twitter className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => window.open(`https://linkedin.com/sharing/share-offsite/?url=${shareUrl}`, '_blank')}
                    className="flex items-center justify-center w-12 h-12 bg-blue-700 text-white rounded-full hover:bg-blue-800 transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => navigator.share?.({ title: shareTitle, url: shareUrl })}
                    className="flex items-center justify-center w-12 h-12 bg-gray-600 text-white rounded-full hover:bg-gray-700 transition-colors"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.article>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 mt-12 lg:mt-0 space-y-8">
            {/* Related Posts */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">Related Articles</h3>
              <div className="space-y-4">
                {post.relatedPosts.map((relatedPost, index) => (
                  <div key={index}>
                    <Link
                      to={`/blog/${relatedPost.slug}`}
                      className="block group"
                    >
                      <h4 className="font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors mb-2">
                        {relatedPost.title}
                      </h4>
                      <span className="text-emerald-600 text-sm font-medium">
                        Read Article →
                      </span>
                    </Link>
                    {index < post.relatedPosts.length - 1 && (
                      <hr className="my-4 border-gray-200" />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Newsletter Signup */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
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

            {/* Contact CTA */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-6 text-center"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Need Expert Advice?</h3>
              <p className="text-gray-600 mb-6 text-sm">
                Our export specialists are here to help with your fresh produce requirements.
              </p>
              <Link
                to="/contact"
                className="inline-block bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold w-full"
              >
                Contact Our Experts
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* CSS for prose styling */}
      <style jsx>{`
        .prose h2 {
          font-size: 1.75rem;
          font-weight: 700;
          color: #111827;
          margin-top: 2rem;
          margin-bottom: 1rem;
          line-height: 1.3;
        }
        
        .prose h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: #111827;
          margin-top: 1.75rem;
          margin-bottom: 0.75rem;
        }
        
        .prose p {
          margin-bottom: 1.25rem;
          line-height: 1.75;
        }
        
        .prose .lead {
          font-size: 1.25rem;
          font-weight: 400;
          color: #4B5563;
          margin-bottom: 2rem;
          line-height: 1.6;
        }
        
        .prose ul, .prose ol {
          margin-bottom: 1.25rem;
          padding-left: 1.5rem;
        }
        
        .prose li {
          margin-bottom: 0.5rem;
          line-height: 1.6;
        }
        
        .prose strong {
          font-weight: 600;
          color: #111827;
        }
      `}</style>
    </div>
  );
};