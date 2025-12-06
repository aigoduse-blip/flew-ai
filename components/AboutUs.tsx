
import React from 'react';
import { TEAM } from '../constants';
import { Linkedin, Twitter, Github, Target, Lightbulb, Rocket } from 'lucide-react';

interface AboutUsProps {
  onJoinClick: () => void;
}

const AboutUs: React.FC<AboutUsProps> = ({ onJoinClick }) => {
  return (
    <section id="about" className="py-24 bg-gray-900 border-t border-gray-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] -right-[10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[10%] -left-[10%] w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <span className="text-blue-500 font-bold tracking-wider text-sm uppercase mb-3 block">داستان ما</span>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6">درباره <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-blue-500">Flew AI</span></h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Flew AI (سابقاً پارسی AI) یک استارت‌آپ نوآور ایرانی است که با الهام از پلتفرم‌های جهانی مثل Zapier و Lindy.ai تاسیس شده است. 
            ما معتقدیم که هوش مصنوعی نباید یک کالای لوکس باشد، بلکه ابزاری قدرتمند در دستان هر مدیر و کارآفرین ایرانی برای فتح بازارهای جدید است.
          </p>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24 max-w-5xl mx-auto">
          <div className="bg-gray-800/50 backdrop-blur-md border border-gray-700 p-8 rounded-3xl hover:border-red-500/50 transition-all duration-300 group">
             <div className="w-14 h-14 bg-red-500/20 rounded-2xl flex items-center justify-center mb-6 text-red-500 group-hover:scale-110 transition-transform">
               <Target className="w-8 h-8" />
             </div>
             <h3 className="text-2xl font-bold text-white mb-4">ماموریت ما (Mission)</h3>
             <p className="text-gray-300 leading-relaxed text-justify">
               توانمندسازی کسب‌وکارهای ایرانی برای رقابت در سطح جهانی. ما متعهدیم با حذف موانع فنی و ارائه ابزارهای اتوماسیون No-Code، هزینه رشد را کاهش دهیم و به مدیران اجازه دهیم بر روی آنچه واقعاً مهم است تمرکز کنند: 
               <span className="text-white font-bold"> خلاقیت و استراتژی.</span>
             </p>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-md border border-gray-700 p-8 rounded-3xl hover:border-blue-500/50 transition-all duration-300 group">
             <div className="w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 text-blue-500 group-hover:scale-110 transition-transform">
               <Lightbulb className="w-8 h-8" />
             </div>
             <h3 className="text-2xl font-bold text-white mb-4">چشم‌انداز ما (Vision)</h3>
             <p className="text-gray-300 leading-relaxed text-justify">
               تبدیل شدن به موتور محرک اقتصاد دیجیتال خاورمیانه تا سال ۱۴۰۵. ما آینده‌ای را می‌سازیم که در آن هر کسب‌وکار کوچک یا بزرگی، مجهز به یک 
               <span className="text-white font-bold"> ارتش هوشمند از ایجنت‌های AI </span>
               است که ۲۴ ساعته برای موفقیت و ثروت‌آفرینی تلاش می‌کنند.
             </p>
          </div>
        </div>

        <div className="text-center mb-12">
           <h3 className="text-2xl font-bold text-white mb-8">تیم رهبری</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 max-w-6xl mx-auto">
          {TEAM.map((member, idx) => (
            <div key={idx} className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 group hover:-translate-y-2 transition-transform duration-300 shadow-xl">
              <div className="h-72 overflow-hidden relative">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-90"></div>
                <div className="absolute bottom-4 right-4 text-white z-10">
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <span className="text-red-500 text-sm font-bold tracking-wide uppercase">{member.role}</span>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-400 mb-6 text-sm leading-6 min-h-[80px]">{member.bio}</p>
                <div className="flex gap-4 border-t border-gray-700 pt-4">
                  <a href="#" className="text-gray-500 hover:text-blue-400 transition-colors"><Linkedin className="w-5 h-5" /></a>
                  <a href="#" className="text-gray-500 hover:text-blue-300 transition-colors"><Twitter className="w-5 h-5" /></a>
                  <a href="#" className="text-gray-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
           <div className="inline-flex items-center gap-2 bg-gray-800 px-6 py-3 rounded-full border border-gray-700 text-gray-300">
              <Rocket className="w-5 h-5 text-yellow-500" />
              <span>ما در حال استخدام استعدادهای درخشان هستیم.</span>
              <button 
                onClick={onJoinClick}
                className="text-white font-bold hover:text-red-500 border-b border-gray-600 hover:border-red-500 transition-colors ml-2 bg-transparent border-0 cursor-pointer"
              >
                پیوستن به ما
              </button>
           </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
