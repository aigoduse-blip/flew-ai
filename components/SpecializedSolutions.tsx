
import React from 'react';
import { SOLUTIONS_DATA } from '../constants';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

interface SpecializedSolutionsProps {
  onContactClick: () => void;
}

const SpecializedSolutions: React.FC<SpecializedSolutionsProps> = ({ onContactClick }) => {
  return (
    <section id="solutions" className="py-24 bg-gray-800 rug-pattern relative border-y border-gray-700">
      <div className="absolute inset-0 bg-gray-900/90"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-red-500 font-bold tracking-wider text-sm uppercase">فراتر از یک ابزار ساده</span>
          <h2 className="text-3xl md:text-5xl font-black text-white mt-2 mb-6">
            راهکارهای تخصصی <span className="text-yellow-400">تجارت و سرمایه</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            ما هوش مصنوعی را برای چالش‌های بزرگ کسب‌وکار شما شخصی‌سازی کرده‌ایم. 
            از اتاق بازرگانی تا بازارهای مالی جهانی.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SOLUTIONS_DATA.map((item, idx) => (
            <div key={item.id} className="group relative bg-gray-900 border border-gray-700 hover:border-red-500 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-900/20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-red-600/10 to-transparent rounded-bl-full -mr-4 -mt-4 transition-all group-hover:scale-110"></div>
              
              <div className="w-16 h-16 bg-gray-800 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors duration-300 shadow-lg shadow-black/50">
                <item.icon className="w-8 h-8 text-red-500 group-hover:text-white transition-colors" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
              <p className="text-gray-400 mb-8 leading-relaxed min-h-[80px]">
                {item.description}
              </p>

              <div className="space-y-3 mb-8">
                {item.stats.map((stat, sIdx) => (
                  <div key={sIdx} className="flex items-center gap-3 text-sm font-medium text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-yellow-500" />
                    {stat}
                  </div>
                ))}
              </div>

              <button 
                className="w-full flex items-center justify-center gap-2 bg-gray-800 hover:bg-white hover:text-gray-900 border border-gray-600 text-white font-bold py-4 rounded-xl transition-all group-hover:border-white"
                onClick={onContactClick}
              >
                دریافت مشاوره تخصصی
                <ArrowLeft className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-r from-red-900/50 to-gray-900 border border-red-500/30 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-right">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">نیاز به تحلیل اختصاصی دارید؟</h3>
            <p className="text-gray-300">طراحی الگوریتم‌های اختصاصی برای صندوق‌های سرمایه‌گذاری و شرکت‌های بازرگانی.</p>
          </div>
          <button 
             onClick={onContactClick}
             className="w-full md:w-auto bg-red-600 hover:bg-red-500 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-red-600/30 transition-all transform hover:scale-105"
          >
            تماس مستقیم: <span dir="ltr">0912 377 2681</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default SpecializedSolutions;
