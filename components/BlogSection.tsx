import React, { useState } from 'react';
import { BLOG_POSTS } from '../constants';
import { BlogPost } from '../types';
import BlogModal from './BlogModal';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const BlogSection: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const openPost = (post: BlogPost) => {
    setSelectedPost(post);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const closePost = () => {
    setSelectedPost(null);
    document.body.style.overflow = 'auto'; // Restore scrolling
  };

  return (
    <>
      <section id="blog" className="py-24 px-4 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <motion.h2 
              className="text-6xl md:text-8xl font-bold text-black tracking-tighter"
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              Journal
            </motion.h2>
            <motion.a 
              href="#" 
              className="hidden md:flex items-center gap-2 font-bold text-xl hover:underline"
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              View All <ArrowRight />
            </motion.a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: false, amount: 0.2 }}
                onClick={() => openPost(post)}
                className="group p-6 rounded-2xl hover:bg-[#F3E8FD] transition-colors h-full flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="aspect-video mb-8 overflow-hidden rounded-xl border-2 border-black">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex gap-3 text-sm font-bold uppercase tracking-wider mb-4">
                    <span className="text-gray-500">{post.date}</span>
                    <span>•</span>
                    <span className="text-black">{post.category}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 leading-tight group-hover:underline">
                    {post.title}
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>
                
                <div className="mt-auto pt-6 border-t border-black/10">
                   <span className="font-bold text-sm uppercase tracking-widest flex items-center gap-2">
                     Read Article <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform"/>
                   </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Full Article Modal */}
      <BlogModal post={selectedPost} onClose={closePost} />
    </>
  );
};

export default BlogSection;