
import React, { useEffect } from 'react';
import { BLOG_POSTS } from '../constants';
import { ArrowLeft, Calendar, User, Clock } from 'lucide-react';

interface BlogArchivePageProps {
  onBack: () => void;
  onPostClick: (id: number) => void;
}

const BlogArchivePage: React.FC<BlogArchivePageProps> = ({ onBack, onPostClick }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'آرشیو مقالات - Flew AI';
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 pt-20 pb-20">
      <div className="container mx-auto px-4">
        <button 
          onClick={onBack}
          className="flex items-center text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 ml-2" />
          بازگشت به خانه
        </button>

        <div className="text-center mb-16">
          <span className="text-red-500 font-bold tracking-wider text-sm uppercase mb-4 block">دانش و آموزش</span>
          <h1 className="text-3xl md:text-5xl font-black text-white mb-6">
            آرشیو کامل <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500">مقالات</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            مجموعه‌ای از بهترین مقالات آموزشی برای ارتقای دانش شما در زمینه هوش مصنوعی و کسب‌وکار.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article 
              key={post.id} 
              className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-red-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-red-900/10 group cursor-pointer flex flex-col"
              onClick={() => onPostClick(post.id)}
            >
              <div className="h-48 overflow-hidden relative shrink-0">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  {post.category}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-500 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-gray-400 text-sm mb-6 line-clamp-3 leading-relaxed flex-1">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-700 mt-auto">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-gray-400" />
                    </div>
                    <span className="text-sm text-gray-400">{post.author}</span>
                  </div>
                  <span className="text-red-500 text-sm font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-4 group-hover:translate-x-0 duration-300">
                    ادامه مطلب <ArrowLeft className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogArchivePage;
