import React from 'react';
import { SAMPLE_PROJECTS } from '../constants';
import { Briefcase, DollarSign, Clock } from 'lucide-react';

const FreelancePanel: React.FC = () => {
  return (
    <section id="freelance" className="py-24 bg-gray-800 rug-pattern relative border-y border-gray-700">
      <div className="absolute inset-0 bg-gray-900/80"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <span className="text-red-500 font-bold tracking-wider text-sm uppercase">بازار کار هوشمند</span>
            <h2 className="text-3xl md:text-5xl font-black text-white mt-2">
              پنل فریلنسرها <span className="text-yellow-400">Ponisha Style</span>
            </h2>
            <p className="text-gray-300 mt-4 max-w-xl">
              سفارش دهید یا پروژه بگیرید. بازاری اختصاصی برای توسعه‌دهندگان ایجنت‌های هوش مصنوعی.
              پرداخت امن با <span className="text-blue-400 font-bold">زرین‌پال</span>.
            </p>
          </div>
          <button className="bg-white text-gray-900 hover:bg-gray-100 font-bold py-3 px-8 rounded-xl shadow-lg transition-all">
            ثبت پروژه جدید
          </button>
        </div>

        <div className="grid gap-4">
          {SAMPLE_PROJECTS.map((project) => (
            <div key={project.id} className="bg-gray-900 border border-gray-700 hover:border-yellow-500/50 p-6 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all hover:shadow-xl hover:shadow-yellow-500/5">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold text-white hover:text-red-500 cursor-pointer transition-colors">
                    {project.title}
                  </h3>
                  <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded font-bold">فعال</span>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-3">
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" /> {project.employer}
                  </span>
                  <span className="flex items-center gap-1 text-yellow-500 font-bold">
                    <DollarSign className="w-4 h-4" /> {project.budget}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" /> {project.posted}
                  </span>
                </div>
                <div className="flex gap-2">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="bg-gray-800 text-gray-300 text-xs px-2 py-1 rounded border border-gray-700">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <button className="w-full md:w-auto bg-transparent border border-red-500 text-red-500 hover:bg-red-500 hover:text-white font-bold py-2 px-6 rounded-lg transition-all">
                ارسال پیشنهاد
              </button>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-8">
           <a href="#" className="text-gray-400 hover:text-white border-b border-gray-600 hover:border-white transition-all pb-1">
             مشاهده همه پروژه‌ها
           </a>
        </div>
      </div>
    </section>
  );
};

export default FreelancePanel;