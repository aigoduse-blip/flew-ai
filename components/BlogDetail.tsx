
import React, { useEffect } from 'react';
import { BlogPost } from '../types';
import { ArrowLeft, Calendar, User, Clock, Share2, Bookmark, BookOpen } from 'lucide-react';

interface BlogDetailProps {
  post: BlogPost;
  onBack: () => void;
  onArchive: () => void;
}

const BlogDetail: React.FC<BlogDetailProps> = ({ post, onBack, onArchive }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [post]);

  return (
    <div className="min-h-screen bg-gray-900 pt-20 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <button 
          onClick={onBack}
          className="flex items-center text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 ml-2" />
          بازگشت به خانه
        </button>

        <article>
          <div className="mb-8">
            <span className="text-red-500 font-bold tracking-wider text-sm uppercase mb-4 block">{post.category}</span>
            <h1 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">{post.title}</h1>
            
            <div className="flex flex-wrap items-center gap-6 text-gray-400 border-b border-gray-800 pb-8">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center border border-gray-700">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-white text-sm font-bold">{post.author}</div>
                  <div className="text-xs">نویسنده</div>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4" /> {post.date}
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4" /> {post.readTime}
              </div>

              <div className="mr-auto flex gap-3">
                <button className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors text-gray-400 hover:text-white">
                  <Share2 className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors text-gray-400 hover:text-white">
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden mb-10 shadow-2xl">
            <img src={post.image} alt={post.title} className="w-full h-auto object-cover max-h-[500px]" />
          </div>

          <div 
            className="prose prose-lg prose-invert max-w-none text-gray-300 leading-8 prose-headings:font-bold prose-headings:text-white prose-a:text-red-400 hover:prose-a:text-red-300 prose-strong:text-white"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
          
        </article>

        {/* Back to Archive Button */}
        <div className="mt-12 flex justify-center border-t border-gray-800 pt-10">
           <button 
             onClick={onArchive}
             className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-xl transition-all font-bold border border-gray-700"
           >
             <BookOpen className="w-5 h-5" />
             بازگشت به آرشیو مقالات
           </button>
        </div>

        {/* CTA Banner inside blog */}
        <div className="mt-16 bg-gradient-to-r from-red-900/50 to-gray-800 rounded-2xl p-8 border border-red-500/30 text-center md:text-right flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">علاقه‌مند به اجرای این راهکار هستید؟</h3>
            <p className="text-gray-300">برای مشاوره رایگان در مورد پیاده‌سازی این تکنولوژی در کسب‌وکار خود تماس بگیرید.</p>
          </div>
          <a href="tel:09123772681" className="whitespace-nowrap bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-all">
            تماس: ۰۹۱۲۳۷۷۲۶۸۱
          </a>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;
