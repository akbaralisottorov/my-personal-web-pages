import React, { useState } from 'react';
import { BlogPost, Comment } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, User, Calendar } from 'lucide-react';

interface BlogModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

const BlogModal: React.FC<BlogModalProps> = ({ post, onClose }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState('');
  const [text, setText] = useState('');

  if (!post) return null;

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    const newComment: Comment = {
      id: Date.now(),
      name,
      text,
      date: new Date().toLocaleDateString('uz-UZ')
    };

    setComments([newComment, ...comments]);
    setName('');
    setText('');
  };

  return (
    <AnimatePresence>
      {post && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 50 }}
            className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl no-scrollbar relative flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Image */}
            <div className="relative h-64 md:h-80 w-full shrink-0">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover"
              />
              <button
                onClick={onClose}
                className="absolute top-4 right-4 bg-white/90 p-2 rounded-full hover:bg-white text-black transition-colors border border-black shadow-lg"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="p-8 md:p-12">
              <div className="flex gap-4 mb-6 text-sm font-bold uppercase tracking-wider text-gray-500">
                <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                <span>•</span>
                <span>{post.category}</span>
                <span>•</span>
                <span>{post.readTime} o'qish</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-black leading-tight">
                {post.title}
              </h2>

              <div 
                className="prose prose-lg max-w-none prose-headings:font-bold prose-a:text-blue-600 mb-16 text-gray-800"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Comment Section */}
              <div className="border-t-2 border-black pt-12">
                <h3 className="text-2xl font-bold mb-8">Fikrlar ({comments.length})</h3>

                {/* Comment Form */}
                <form onSubmit={handleCommentSubmit} className="mb-12 bg-gray-50 p-6 rounded-2xl border border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <input
                      type="text"
                      placeholder="Ismingiz"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-black transition-colors"
                    />
                  </div>
                  <textarea
                    placeholder="Fikringizni yozib qoldiring..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    rows={3}
                    className="w-full bg-white px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-black transition-colors mb-4"
                  />
                  <button 
                    type="submit"
                    className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-bold hover:bg-[#1967D2] transition-colors"
                  >
                    <Send size={18} />
                    Yuborish
                  </button>
                </form>

                {/* Comment List */}
                <div className="space-y-6">
                  {comments.length === 0 ? (
                    <p className="text-gray-500 italic">Hozircha fikrlar yo'q. Birinchi bo'lib yozib qoldiring!</p>
                  ) : (
                    comments.map((comment) => (
                      <motion.div 
                        key={comment.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex gap-4 p-4 border-b border-gray-100 last:border-0"
                      >
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
                          <User size={20} className="text-gray-500" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold">{comment.name}</span>
                            <span className="text-xs text-gray-400">• {comment.date}</span>
                          </div>
                          <p className="text-gray-700">{comment.text}</p>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BlogModal;