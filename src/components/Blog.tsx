import React, { useState } from 'react';
import { Clock, ArrowRight, BookOpen, X } from 'lucide-react';
import { blogPosts, BlogPost } from '../data/blogPosts';

const Blog: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Health & Wellness': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Nutrition': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Motivation': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'Empowerment': return 'bg-pink-500/20 text-pink-400 border-pink-500/30';
      default: return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
    }
  };

  const openFullPost = (post: BlogPost) => {
    setSelectedPost(post);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const closeFullPost = () => {
    setSelectedPost(null);
    document.body.style.overflow = 'unset'; // Restore scrolling
  };

  return (
    <section id="blog" className="py-20 px-4 relative">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Wellness</span> <span className="text-purple-400 glow-text">Blog</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Expert insights, practical tips, and inspiration to support your fitness journey. 
            Real advice for real women pursuing their health and wellness goals.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-gradient-to-br from-purple-600/10 to-purple-400/10 border border-purple-500/20 rounded-xl overflow-hidden hover:border-purple-400/40 transition-all duration-300 group"
            >
              {/* Post Header */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getCategoryColor(post.category)}`}>
                    {post.category}
                  </span>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Clock size={16} />
                    {post.readTime}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {post.excerpt}
                </p>
                
                <button
                  onClick={() => openFullPost(post)}
                  className="inline-flex items-center gap-2 text-purple-400 font-semibold hover:text-purple-300 transition-colors group-hover:gap-3"
                >
                  Read Full Article
                  <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Full Post Modal */}
        {selectedPost && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-start justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-black border border-purple-500/30 rounded-xl max-w-4xl w-full my-8 relative">
              {/* Close Button */}
              <button
                onClick={closeFullPost}
                className="absolute top-6 right-6 text-gray-400 hover:text-white z-10 bg-black/50 p-2 rounded-full"
              >
                <X size={20} />
              </button>

              {/* Post Content */}
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getCategoryColor(selectedPost.category)}`}>
                    {selectedPost.category}
                  </span>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Clock size={16} />
                    {selectedPost.readTime}
                  </div>
                </div>

                <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  {selectedPost.title}
                </h1>

                {/* Introduction */}
                <div className="prose prose-invert max-w-none">
                  <p className="text-lg text-gray-300 leading-relaxed mb-8">
                    {selectedPost.content.introduction}
                  </p>

                  {/* Content Sections */}
                  {selectedPost.content.sections.map((section, index) => (
                    <div key={index} className="mb-8">
                      <h2 className="text-2xl font-bold text-purple-300 mb-4">
                        {section.title}
                      </h2>
                      <p className="text-gray-300 leading-relaxed mb-4">
                        {section.content}
                      </p>
                      {section.points && (
                        <ul className="list-none space-y-2 ml-4">
                          {section.points.map((point, pointIndex) => (
                            <li key={pointIndex} className="text-gray-300 flex items-start gap-3">
                              <span className="text-purple-400 font-bold">•</span>
                              {point}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}

                  {/* Conclusion */}
                  <div className="bg-gradient-to-r from-purple-600/20 to-purple-400/20 border border-purple-400/30 rounded-xl p-6">
                    <h2 className="text-2xl font-bold text-purple-300 mb-4 flex items-center gap-2">
                      <BookOpen size={24} />
                      Key Takeaway
                    </h2>
                    <p className="text-gray-300 leading-relaxed">
                      {selectedPost.content.conclusion}
                    </p>
                  </div>
                </div>

                {/* CTA at bottom of article */}
                <div className="mt-8 text-center">
                  <div className="bg-gradient-to-r from-purple-600/20 to-purple-400/20 border border-purple-400/30 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-white mb-3">
                      Ready to Start Your Fitness Journey?
                    </h3>
                    <p className="text-gray-300 mb-4">
                      Take the first step towards a stronger, healthier you with a personalized consultation.
                    </p>
                    <button 
                      onClick={() => {
                        closeFullPost();
                        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="bg-gradient-to-r from-purple-600 to-purple-400 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 glow-button"
                    >
                      Book Free Consultation
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-purple-600/20 to-purple-400/20 border border-purple-400/30 rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Get Personalized Advice
            </h3>
            <p className="text-gray-300 mb-6">
              While these articles provide great general advice, nothing beats personalized guidance. 
              Work with Charlie to create a plan tailored specifically to your goals and needs.
            </p>
            <button className="bg-gradient-to-r from-purple-600 to-purple-400 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 glow-button">
              Schedule Your Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;